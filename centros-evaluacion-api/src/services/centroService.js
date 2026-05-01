const centroRepository = require('../repositories/centroRepository');

class CentroService {
  async getAllCentros() {
    return await centroRepository.findAll();
  }

  async getCentroById(id) {
    return await centroRepository.findById(id);
  }

  async createCentro(data) {
    return await centroRepository.create(data);
  }

  async updateCentro(id, data) {
    return await centroRepository.update(id, data);
  }

  async deleteCentro(id) {
    return await centroRepository.delete(id);
  }
}

module.exports = new CentroService();
