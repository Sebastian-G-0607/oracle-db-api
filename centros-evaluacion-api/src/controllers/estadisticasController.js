const estadisticasService = require('../services/estadisticasService');

class EstadisticasController {
    async getEstadisticas(req, res) {
        try {
            const { centro, escuela } = req.params;
            const data = await estadisticasService.getEstadisticas(centro, escuela);
            if (!data) {
                return res.status(404).json({ message: 'No se encontraron estadísticas para los parámetros proporcionados' });
            }
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al obtener estadísticas' });
        }
    }

    async getRankingEvaluaciones(req, res) {
        try {
            const data = await estadisticasService.getRankingEvaluaciones();
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al obtener el ranking de evaluaciones' });
        }
    }

    async getPreguntaMenoresAciertos(req, res) {
        try {
            const data = await estadisticasService.getPreguntaMenoresAciertos();
            if (!data) {
                return res.status(404).json({ message: 'No se encontraron datos de preguntas' });
            }
            res.json(data);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Error al obtener la pregunta con menores aciertos' });
        }
    }
}

module.exports = new EstadisticasController();
