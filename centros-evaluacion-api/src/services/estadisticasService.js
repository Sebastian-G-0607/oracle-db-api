const estadisticasRepository = require('../repositories/estadisticasRepository');

class EstadisticasService {
    async getEstadisticas(centroId, escuelaId) {
        return await estadisticasRepository.getEstadisticas(centroId, escuelaId);
    }

    async getRankingEvaluaciones() {
        return await estadisticasRepository.getRankingEvaluaciones();
    }
}

module.exports = new EstadisticasService();
