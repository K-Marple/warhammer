const mongoose = require('mongoose');

const miniatureSchema = mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  img: { type: String },
  own: { type: String },
  points_value: { type: String },
  movement: { type: String },
  weapon_skill: { type: String },
  ballistic_skill: { type: String },
  strength: { type: String },
  toughness: { type: String },
  wounds: { type: String },
  attacks: { type: String },
  leadership: { type: String },
  save: { type: String },
});

module.exports = mongoose.models.Miniature || mongoose.model('Miniature', miniatureSchema);
