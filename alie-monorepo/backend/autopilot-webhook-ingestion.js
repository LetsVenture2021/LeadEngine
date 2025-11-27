// Node.js Webhook Ingestion Endpoints for A.L.I.E.
// These endpoints accept real-time data pushes from external systems
// such as tax lien feeds, skip tracing APIs, CRMs, or marketing platforms.

const express = require('express');
const router = express.Router();

// Import or reference shared data stores from backend
const { masterLeads, normalizeLead } = require('./shared');
const { routeLead } = require('./marketRouter');
const emitter = require('./emitter');

// UNIVERSAL WEBHOOK ENDPOINT
// Accepts ANY JSON payload and attempts auto-normalization
router.post('/webhook/universal', (req, res) => {
  const payload = req.body;

  try {
    // Auto-detect list or single object
    const dataset = Array.isArray(payload) ? payload : [payload];

    dataset.forEach(item => {
      const clean = normalizeLead({
        id: item.id || item.leadId || item.recordId,
        ownerFirst: item.firstName || item.ownerFirst || null,
        ownerLast: item.lastName || item.ownerLast || null,
        address: item.address || item.propertyAddress || null,
        city: item.city || null,
        state: item.state || null,
        zip: item.zip || item.zipCode || null,
        lienAmount: item.lien || item.taxLienAmount || 0,
        mlsAmount: item.marketValue || item.mlsAmount || 0,
        touches: item.touches || item.contactCount || 0,
        skip: item.skip || 0,
        notes: item.notes || JSON.stringify(item)
      });

      routeLead(clean);
      masterLeads.push(clean);
      emitter.emit('lead_ingested', clean);
    });

    res.json({ status: 'success', ingested: dataset.length });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// TAX LIEN FEED WEBHOOK
router.post('/webhook/tax-lien', (req, res) => {
  const { owner, address, lienAmount, assessorId, filingDate } = req.body;

  const clean = normalizeLead({
    ownerFirst: owner?.first || null,
    ownerLast: owner?.last || null,
    address,
    city: req.body.city,
    state: req.body.state,
    zip: req.body.zip,
    lienAmount,
    notes: `Tax lien feed | Assessor ID: ${assessorId} | Filed: ${filingDate}`
  });

  routeLead(clean);
  masterLeads.push(clean);
  emitter.emit('lead_ingested', clean);

  res.json({ status: 'tax_lien_ingested', record: clean });
});

// SKIP TRACE PROVIDER WEBHOOK
router.post('/webhook/skip-trace', (req, res) => {
  const { data } = req.body;

  const clean = normalizeLead({
    ownerFirst: data.name?.first,
    ownerLast: data.name?.last,
    address: data.address?.full,
    city: data.address?.city,
    state: data.address?.state,
    zip: data.address?.zip,
    notes: 'Skip trace result payload received',
    touches: 0,
    skip: 1
  });

  routeLead(clean);
  masterLeads.push(clean);
  emitter.emit('lead_ingested', clean);

  res.json({ status: 'skip_trace_ingested', record: clean });
});

// CRM PUSH WEBHOOK (Salesforce, HubSpot, GoHighLevel)
router.post('/webhook/crm', (req, res) => {
  const { contact } = req.body;

  const clean = normalizeLead({
    id: contact.id,
    ownerFirst: contact.firstName,
    ownerLast: contact.lastName,
    address: contact.address,
    city: contact.city,
    state: contact.state,
    zip: contact.zip,
    notes: 'CRM lead push event'
  });

  routeLead(clean);
  masterLeads.push(clean);
  emitter.emit('lead_ingested', clean);

  res.json({ status: 'crm_lead_ingested', record: clean });
});

module.exports = router;
