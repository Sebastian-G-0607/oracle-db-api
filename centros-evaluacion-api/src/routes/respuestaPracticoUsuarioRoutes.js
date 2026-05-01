const express = require('express');
const router = express.Router();
const respuestaPracticoUsuarioController = require('../controllers/respuestaPracticoUsuarioController');

router.get('/', respuestaPracticoUsuarioController.getAll.bind(respuestaPracticoUsuarioController));
router.get('/:id', respuestaPracticoUsuarioController.getById.bind(respuestaPracticoUsuarioController));
router.post('/', respuestaPracticoUsuarioController.create.bind(respuestaPracticoUsuarioController));
router.put('/:id', respuestaPracticoUsuarioController.update.bind(respuestaPracticoUsuarioController));
router.delete('/:id', respuestaPracticoUsuarioController.delete.bind(respuestaPracticoUsuarioController));

module.exports = router;
