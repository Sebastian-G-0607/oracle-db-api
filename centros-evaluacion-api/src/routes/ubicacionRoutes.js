const express = require('express');
const router = express.Router();
const ubicacionController = require('../controllers/ubicacionController');

router.get('/', ubicacionController.getAll.bind(ubicacionController));
router.get('/:id', ubicacionController.getById.bind(ubicacionController));
router.post('/', ubicacionController.create.bind(ubicacionController));
router.put('/:id', ubicacionController.update.bind(ubicacionController));
router.delete('/:id', ubicacionController.delete.bind(ubicacionController));

module.exports = router;
