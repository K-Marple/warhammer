var Sequence = require('../models/sequence');

var maxFactionId;
var maxMiniatureId;
var maxContactId;
var sequenceId = null;

async function initializeSequence() {
  try {
    const sequence = await Sequence.findOne({});
    if (sequence) {
      sequenceId = sequence._id;
      maxFactionId = sequence.maxFactionId;
      maxMiniatureId = sequence.maxMiniatureId;
      maxContactId = sequence.maxContactId;
    }
  } catch (err) {
    console.log('Error intializing sequence generator:', err);
  }
}

function SequenceGenerator() {
  initializeSequence();
}

SequenceGenerator.prototype.nextId = async function (collectionType) {
  var updateObject = {};
  var nextId;

  switch (collectionType) {
    case 'factions':
      maxFactionId++;
      updateObject = { maxFactionId: maxFactionId };
      nextId = maxFactionId;
      break;
    case 'miniatures':
      maxMiniatureId++;
      updateObject = { maxMiniatureId: maxMiniatureId };
      nextId = maxMiniatureId;
      break;
    default:
      return -1;
  }

  try {
    await Sequence.updateOne({ _id: sequenceId }, { $set: updateObject });
  } catch (err) {
    console.log('nextId error = ' + err);
    return null;
  }
  return nextId;
};

module.exports = new SequenceGenerator();
