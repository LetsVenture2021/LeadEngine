const masterLeads = [];

function normalizeLead(lead){
  return {
    id: lead.id || lead.leadId || null,
    ownerFirst: lead.ownerFirst || null,
    ownerLast: lead.ownerLast || null,
    address: lead.address || null,
    city: lead.city || null,
    state: lead.state || null,
    zip: lead.zip || null,
    lienAmount: Number(lead.lienAmount || 0),
    mlsAmount: Number(lead.mlsAmount || 0),
    touches: Number(lead.touches || 0),
    skip: Number(lead.skip || 0),
    notes: lead.notes || null,
    scores: lead.scores || null,
    enriched: lead.enriched || null,
    stage: lead.stage || null
  };
}

module.exports = { masterLeads, normalizeLead };
