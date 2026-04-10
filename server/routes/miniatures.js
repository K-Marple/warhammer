const express = require('express');
const router = express.Router();

const idGenerator = require('./sequenceGenerator');
const Miniature = require('../models/miniature');

router.get('/', (req, res, next) => {
  const miniatures = Miniature.find()
    .then((miniatures) => {
      if (!miniatures) {
        res.status(404).json({
          message: 'No miniatures found',
        });
      } else {
        res.status(200).json({
          message: 'Miniatures fetched',
          miniatures: miniatures,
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
  const maxMiniatureId = idGenerator.nextId('miniatures');
  const miniature = new Miniature({
    id: maxMiniatureId,
    name: req.body.name,
    img: req.body.img,
    own: req.body.own,
    points_value: req.body.points_value,
    movement: req.body.movement,
    weapon_skill: req.body.weapon_skill,
    ballistic_skill: req.body.ballistic_skill,
    strength: req.body.strength,
    toughness: req.body.toughness,
    wounds: req.body.wounds,
    attacks: req.body.attacks,
    leadership: req.body.leadership,
    save: req.body.save,
  });
  miniature
    .save()
    .then((createdMiniature) => {
      res.status(201).json({
        message: 'Miniature added',
        miniature: createdMiniature,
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
  Miniature.findOne({ id: req.params.id })
    .then((miniature) => {
      miniature.name = req.body.name;
      miniature.img = req.body.img;
      miniature.own = req.body.own;
      miniature.points_value = req.body.points_value;
      miniature.movement = req.body.movement;
      miniature.weapon_skill = req.body.weapon_skill;
      miniature.ballistic_skill = req.body.ballistic_skill;
      miniature.strength = req.body.strength;
      miniature.toughness = req.body.toughness;
      miniature.wounds = req.body.wounds;
      miniature.attacks = req.body.attacks;
      miniature.leadership = req.body.leadership;
      miniature.save = req.body.save;

      Miniature.updateOne({ id: req.params.id }, miniature)
        .then((result) => {
          res.status(204).json({
            message: 'Miniature updated',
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
        message: 'Miniature not found',
        error: { miniature: 'Miniature not found' },
      });
    });
});

router.delete('/:id', (req, res, next) => {
  Miniature.findOne({ id: req.params.id })
    .then((miniature) => {
      Miniature.deleteOne({ id: req.params.id }).then((result) => {
        res.status(204).json({
          message: 'Miniature deleted',
          error: error,
        });
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: 'Miniature not found',
        error: { miniature: 'Miniature not found' },
      });
    });
});

module.exports = router;
