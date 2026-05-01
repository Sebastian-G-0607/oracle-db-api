const express = require('express');
const router = express.Router();
const examenController = require('../controllers/examenController');

router.get('/', examenController.getAll.bind(examenController));
router.get('/:id', examenController.getById.bind(examenController));
router.post('/', examenController.create.bind(examenController));
router.put('/:id', examenController.update.bind(examenController));
router.delete('/:id', examenController.delete.bind(examenController));

module.exports = router;
