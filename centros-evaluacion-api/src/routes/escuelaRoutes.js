const express = require('express');
const router = express.Router();
const escuelaController = require('../controllers/escuelaController');

router.get('/', escuelaController.getAll.bind(escuelaController));
router.get('/:id', escuelaController.getById.bind(escuelaController));
router.post('/', escuelaController.create.bind(escuelaController));
router.put('/:id', escuelaController.update.bind(escuelaController));
router.delete('/:id', escuelaController.delete.bind(escuelaController));

module.exports = router;
