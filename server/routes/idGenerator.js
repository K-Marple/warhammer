var Id = require('../models/id');

var maxFactionId;
var maxMiniatureId;
var sequenceId = null;

async function initializeId() {
  try {
    const id = await Id.findOne({});
    if (id) {
      sequenceId = id._id;
      maxFactionId = id.maxFactionId;
      maxMiniatureId = id.maxMiniatureId;
    }
  } catch (err) {
    console.log('Error intializing id generator:', err);
  }
}

function IdGenerator() {
  initializeId();
}

IdGenerator.prototype.nextId = async function (collectionType) {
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
    await Id.updateOne({ _id: sequenceId }, { $set: updateObject });
  } catch (err) {
    console.log('nextId error: ' + err);
    return null;
  }
  return nextId;
};

module.exports = new IdGenerator();
