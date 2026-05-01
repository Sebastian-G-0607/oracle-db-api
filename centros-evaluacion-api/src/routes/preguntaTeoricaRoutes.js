const express = require('express');
const router = express.Router();
const preguntaTeoricaController = require('../controllers/preguntaTeoricaController');

router.get('/', preguntaTeoricaController.getAll.bind(preguntaTeoricaController));
router.get('/:id', preguntaTeoricaController.getById.bind(preguntaTeoricaController));
router.post('/', preguntaTeoricaController.create.bind(preguntaTeoricaController));
router.put('/:id', preguntaTeoricaController.update.bind(preguntaTeoricaController));
router.delete('/:id', preguntaTeoricaController.delete.bind(preguntaTeoricaController));

module.exports = router;
