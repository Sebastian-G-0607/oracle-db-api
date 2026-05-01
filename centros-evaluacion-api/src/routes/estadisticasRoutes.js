const { Router } = require('express');
const estadisticasController = require('../controllers/estadisticasController');

const router = Router();

router.get('/:centro/:escuela', estadisticasController.getEstadisticas);

module.exports = router;
