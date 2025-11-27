function marketShard(zip){
  if(zip.startsWith('78')) return 'Austin';
  if(zip.startsWith('90')) return 'LosAngeles';
  return 'General';
}

function routeLead(lead){
  lead.market = marketShard(lead.zip || '');
  return lead;
}

module.exports = { routeLead };
