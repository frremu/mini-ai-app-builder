const mongoose = require('mongoose');

const requirementSchema = new mongoose.Schema({
  appName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  entities: [{
    name: String,
    fields: [{
      name: String,
      type: String,
      required: Boolean
    }]
  }],
  roles: [String],
  features: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Requirement', requirementSchema);
