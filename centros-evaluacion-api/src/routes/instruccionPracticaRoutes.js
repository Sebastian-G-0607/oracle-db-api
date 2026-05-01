const express = require('express');
const router = express.Router();
const instruccionPracticaController = require('../controllers/instruccionPracticaController');

router.get('/', instruccionPracticaController.getAll.bind(instruccionPracticaController));
router.get('/:id', instruccionPracticaController.getById.bind(instruccionPracticaController));
router.post('/', instruccionPracticaController.create.bind(instruccionPracticaController));
router.put('/:id', instruccionPracticaController.update.bind(instruccionPracticaController));
router.delete('/:id', instruccionPracticaController.delete.bind(instruccionPracticaController));

module.exports = router;
