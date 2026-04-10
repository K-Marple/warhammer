const express = require('express');
const router = express.Router();

const idGenerator = require('./sequenceGenerator');
const Faction = require('../models/faction');

router.get('/', (req, res, next) => {
  const factions = Faction.find()
    .then((factions) => {
      if (!factions) {
        res.status(404).json({
          message: 'No factions found',
        });
      } else {
        res.status(200).json({
          message: 'Factions fetched',
          factions: factions,
        });
      }
    })
    .catch((error) => {
      res.status(500).json({
        title: 'Error occured',
        error: error,
      });
    });
});

router.post('/', (req, res, next) => {
  const maxFactionId = idGenerator.nextId('factions');
  const faction = new Faction({
    id: maxFactionId,
    name: req.body.name,
    img: req.body.img,
    affiliation: req.body.affiliation,
  });
  faction
    .save()
    .then((createdFaction) => {
      res.status(201).json({
        message: 'Faction added',
        faction: createdFaction,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Error occured',
        error: error,
      });
    });
});

router.put('/:id', (req, res, next) => {
  Faction.findOne({ id: req.params.id })
    .then((faction) => {
      faction.name = req.body.name;
      faction.img = req.body.img;
      faction.affiliation = req.body.affiliation;

      Faction.updateOne({ id: req.params.id }, faction)
        .then((result) => {
          res.status(204).json({
            message: 'Faction updated',
          });
        })
        .catch((error) => {
          res.status(500).json({
            message: 'Error occured',
            error: error,
          });
        });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Faction not found',
        error: { faction: 'Faction not found' },
      });
    });
});

router.delete('/:id', (req, res, next) => {
  Faction.findOne({ id: req.params.id })
    .then((faction) => {
      Faction.deleteOne({ id: req.params.id }).then((result) => {
        res.status(204).json({
          message: 'Faction deleted',
          error: error,
        });
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Faction not found',
        error: { faction: 'Faction not found' },
      });
    });
});

module.exports = router;
