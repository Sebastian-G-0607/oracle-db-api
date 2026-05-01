const ubicacionRepository = require('../repositories/ubicacionRepository');

class UbicacionService {
  async getAll() { return await ubicacionRepository.findAll(); }
  async getById(id) { return await ubicacionRepository.findById(id); }
  async create(data) { return await ubicacionRepository.create(data); }
  async update(id, data) { return await ubicacionRepository.update(id, data); }
  async delete(id) { return await ubicacionRepository.delete(id); }
}

module.exports = new UbicacionService();
