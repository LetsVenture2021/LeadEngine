const AWS = require('aws-sdk');

const sqs = new AWS.SQS({ region: process.env.AWS_REGION || 'us-east-1' });

function enqueueLead(lead){
  if(!process.env.SQS_URL) throw new Error('SQS_URL is not set');

  return sqs.sendMessage({
    QueueUrl: process.env.SQS_URL,
    MessageBody: JSON.stringify(lead)
  }).promise();
}

module.exports = { enqueueLead };
