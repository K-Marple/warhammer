const mongoose = require('mongoose');

const factionSchema = mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  img: { type: String },
  affiliation: { type: String, required: true },
});

module.exports = mongoose.models.Faction || mongoose.model('Faction', factionSchema);
