const mongoose = require('mongoose');

const sequenceSchema = mongoose.Schema({
  id: { type: String, required: true },
  maxDocumentId: { type: Number },
  maxMiniatureId: { type: Number },
});

module.exports = mongoose.model('Sequence', sequenceSchema);
