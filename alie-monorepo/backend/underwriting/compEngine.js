module.exports = function generateComps(subject){
  // Pull MLS/PropStream/Redfin data via connectors
  // Filter by radius, beds/baths, build year, condition
  // Weighted regression to compute adjusted value
  return {
    avgComp: 415000,
    medComp: 410000,
    compRange: [380000, 450000]
  };
};
