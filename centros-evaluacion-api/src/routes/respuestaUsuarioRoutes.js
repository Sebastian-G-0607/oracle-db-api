const express = require('express');
const router = express.Router();
const respuestaUsuarioController = require('../controllers/respuestaUsuarioController');

router.get('/', respuestaUsuarioController.getAll.bind(respuestaUsuarioController));
router.get('/:id', respuestaUsuarioController.getById.bind(respuestaUsuarioController));
router.post('/', respuestaUsuarioController.create.bind(respuestaUsuarioController));
router.put('/:id', respuestaUsuarioController.update.bind(respuestaUsuarioController));
router.delete('/:id', respuestaUsuarioController.delete.bind(respuestaUsuarioController));

module.exports = router;
