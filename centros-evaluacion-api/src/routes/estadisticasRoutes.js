const { Router } = require('express');
const estadisticasController = require('../controllers/estadisticasController');

const router = Router();

router.get('/ranking-evaluaciones', estadisticasController.getRankingEvaluaciones);
router.get('/menor-aciertos', estadisticasController.getPreguntaMenoresAciertos);
router.get('/:centro/:escuela', estadisticasController.getEstadisticas);

module.exports = router;
