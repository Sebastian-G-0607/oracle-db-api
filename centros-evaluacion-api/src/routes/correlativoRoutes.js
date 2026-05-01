const express = require('express');
const router = express.Router();
const correlativoController = require('../controllers/correlativoController');

router.get('/', correlativoController.getAll.bind(correlativoController));
router.get('/:id', correlativoController.getById.bind(correlativoController));
router.post('/', correlativoController.create.bind(correlativoController));
router.put('/:id', correlativoController.update.bind(correlativoController));
router.delete('/:id', correlativoController.delete.bind(correlativoController));

module.exports = router;
