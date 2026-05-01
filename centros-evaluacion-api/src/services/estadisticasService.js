const estadisticasRepository = require('../repositories/estadisticasRepository');

class EstadisticasService {
    async getEstadisticas(centroId, escuelaId) {
        return await estadisticasRepository.getEstadisticas(centroId, escuelaId);
    }

    async getRankingEvaluaciones() {
        return await estadisticasRepository.getRankingEvaluaciones();
    }

    async getPreguntaMenoresAciertos() {
        return await estadisticasRepository.getPreguntaMenoresAciertos();
    }
}

module.exports = new EstadisticasService();
