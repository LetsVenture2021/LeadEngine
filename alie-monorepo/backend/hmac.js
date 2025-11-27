const crypto = require('crypto');

function verifyHMAC(req, res, next){
  const sig = req.headers['x-signature'];
  const hash = crypto
    .createHmac('sha256', process.env.SECRET)
    .update(JSON.stringify(req.body))
    .digest('hex');

  if(sig !== hash) return res.status(403).send('invalid');
  next();
}

module.exports = verifyHMAC;
