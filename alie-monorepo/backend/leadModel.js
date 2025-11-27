const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  id: String,
  ownerFirst: String,
  ownerLast: String,
  address: String,
  city: String,
  state: String,
  zip: String,
  lienAmount: Number,
  mlsAmount: Number,
  touches: Number,
  skip: Number,
  notes: String,
  scores: Object,
  enriched: Object,
  stage: String
});

module.exports = mongoose.model('Lead', LeadSchema);
