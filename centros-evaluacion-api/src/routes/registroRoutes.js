const express = require('express');
const router = express.Router();
const registroController = require('../controllers/registroController');

router.get('/', registroController.getAll.bind(registroController));
router.get('/:id', registroController.getById.bind(registroController));
router.post('/', registroController.create.bind(registroController));
router.put('/:id', registroController.update.bind(registroController));
router.delete('/:id', registroController.delete.bind(registroController));

module.exports = router;
