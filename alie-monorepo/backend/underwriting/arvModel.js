module.exports = function computeARV(comps, conditionScore){
  const base = comps.medComp;
  const adj = conditionScore < 0.5 ? -0.08 : 0.05;
  return base * (1 + adj);
};
