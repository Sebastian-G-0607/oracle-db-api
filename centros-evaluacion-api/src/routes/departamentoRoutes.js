const express = require('express');
const router = express.Router();
const departamentoController = require('../controllers/departamentoController');

router.get('/', departamentoController.getAll.bind(departamentoController));
router.get('/:id', departamentoController.getById.bind(departamentoController));
router.post('/', departamentoController.create.bind(departamentoController));
router.put('/:id', departamentoController.update.bind(departamentoController));
router.delete('/:id', departamentoController.delete.bind(departamentoController));

module.exports = router;
