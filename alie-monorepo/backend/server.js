const express = require('express');
const mongoose = require('mongoose');
const auth = require('./auth');
const verifyHMAC = require('./hmac');
const { startWebsocket } = require('./ws');
const { registerEventHandlers } = require('./events');
const { startWorker } = require('./queueWorker');
require('./cron'); // schedules periodic reconciliation

const ingestionRouter = require('./autopilot-webhook-ingestion');

const app = express();
app.use(express.json());

// Protect API endpoints with API key
app.use(auth);

// Apply HMAC verification to webhook traffic when SECRET is set
app.use((req, res, next) => {
  if(process.env.SECRET && req.path.startsWith('/webhook')) return verifyHMAC(req, res, next);
  return next();
});

// Ingestion routes (webhooks)
app.use(ingestionRouter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;

async function start(){
  const dbUrl = process.env.DB_URL || 'mongodb://localhost:27017/autopilot';
  await mongoose.connect(dbUrl);

  registerEventHandlers();
  startWebsocket();
  startWorker().catch(err => console.error('Queue worker failed to start', err));

  app.listen(PORT, () => {
    console.log(`API listening on ${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server', err);
  process.exit(1);
});
