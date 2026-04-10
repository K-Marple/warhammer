const mongoose = require('mongoose');

const idSchema = mongoose.Schema({
  id: { type: String, required: true },
  maxMiniatureId: { type: Number },
  maxFactionId: { type: Number },
});

module.exports = mongoose.model('Id', idSchema);
