const estadisticasRepository = require('../repositories/estadisticasRepository');

class EstadisticasService {
    async getEstadisticas(centroId, escuelaId) {
        return await estadisticasRepository.getEstadisticas(centroId, escuelaId);
    }
}

module.exports = new EstadisticasService();
