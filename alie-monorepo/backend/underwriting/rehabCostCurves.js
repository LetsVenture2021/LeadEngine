module.exports = function estimateRehab(scope){
  const multipliers = { light: 25, medium: 45, heavy: 70 }; // $/ft²
  const level = scope.level || 'light';
  const rate = multipliers[level] || 0;
  return (scope.sqft || 0) * rate;
};
