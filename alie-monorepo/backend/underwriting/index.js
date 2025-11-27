const comps = require('./compEngine');
const arv = require('./arvModel');
const rehab = require('./rehabCostCurves');
const dscr = require('./dscrCalculator');
const exit = require('./exitStrategy');

module.exports = function underwrite(property){
  const conditionScore = property.conditionScore ?? 0.5;
  const scope = property.scope || { sqft: 0, level: 'light' };
  const financing = property.financing || { noi: 0, annualDebt: 1 };
  const purchasePrice = property.purchasePrice || 0;

  const compData = comps(property);
  const arvValue = arv(compData, conditionScore);
  const rehabCost = rehab(scope);
  const dscrValue = dscr(financing);
  const exitPlan = exit(arvValue, rehabCost, purchasePrice);
  return { compData, arvValue, rehabCost, dscrValue, exitPlan };
};
