module.exports = function calcDSCR({ noi, annualDebt }){
  if(!annualDebt) return 0;
  return noi / annualDebt;
};
