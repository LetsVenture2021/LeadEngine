module.exports = function exitAnalysis(arv, rehab, purchase){
  const flipProfit = arv - (purchase + rehab);
  const brrrrEquity = arv * 0.75 - purchase - rehab;
  return { flipProfit, brrrrEquity };
};
