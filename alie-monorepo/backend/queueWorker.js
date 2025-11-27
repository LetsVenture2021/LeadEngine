const { Kafka } = require('kafkajs');
const emitter = require('./emitter');

// Placeholder; replace with real processing logic.
async function processLead(lead){
  // TODO: implement lead persistence/enrichment
  return lead;
}

const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID || 'lead-engine-worker',
  brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(',').map(s => s.trim())
});

const consumer = kafka.consumer({ groupId: process.env.KAFKA_GROUP_ID || 'lead-workers' });

async function startWorker(){
  await consumer.connect();
  await consumer.subscribe({ topic: process.env.KAFKA_TOPIC || 'lead-ingestion', fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const lead = JSON.parse(message.value.toString());
      emitter.emit('queue_message', lead);
      await processLead(lead);
    }
  });
}

module.exports = { startWorker, consumer, processLead };
