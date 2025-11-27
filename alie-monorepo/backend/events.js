const emitter = require('./emitter');
const underwrite = require('./underwriting');
const Lead = require('./leadModel');

function enrichLead(lead){ return { ...lead, enriched: true }; }
function scoreLead(lead){ return { ...lead, scored: true }; }
function createOpportunity(lead){ return { ...lead, opportunity: true }; }
async function updateStage(lead){ return Lead.updateOne({ id: lead.id }, { $set: { stage: lead.stage || 'underwriting', scores: lead.scores, enriched: lead.enriched } }, { upsert: true }); }
async function syncCRM(payload){ return payload; }
async function reconcileState(payload){ return payload; }

function registerEventHandlers(){
  emitter.on('lead_ingested', async lead => {
    const enriched = enrichLead(lead);
    const uw = underwrite(enriched);
    const scored = scoreLead({ ...enriched, scores: uw });
    const opp = createOpportunity(scored);
    await updateStage({ ...scored, stage: 'underwriting' });
    emitter.emit('score_updated', uw);
    return { enriched, scored, opp };
  });

  emitter.on('queue_message', async lead => {
    const enriched = enrichLead(lead);
    const uw = underwrite(enriched);
    const scored = scoreLead({ ...enriched, scores: uw });
    const opp = createOpportunity(scored);
    await updateStage({ ...scored, stage: 'underwriting' });
    emitter.emit('score_updated', uw);
    return { enriched, scored, opp };
  });

  emitter.on('crm_sync', async payload => {
    await syncCRM(payload);
  });

  emitter.on('reconciliation_run', async payload => {
    await reconcileState(payload);
  });
}

module.exports = { registerEventHandlers };
