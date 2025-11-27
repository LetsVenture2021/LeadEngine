const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID || 'lead-engine',
  brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(',').map(s => s.trim())
});

const producer = kafka.producer();

async function sendLead(lead){
  await producer.connect();
  await producer.send({
    topic: 'lead-ingestion',
    messages: [{ value: JSON.stringify(lead) }]
  });
}

module.exports = { producer, sendLead };
