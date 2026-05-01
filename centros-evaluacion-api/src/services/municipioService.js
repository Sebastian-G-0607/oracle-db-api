const municipioRepository = require('../repositories/municipioRepository');

class MunicipioService {
  async getAll() { return await municipioRepository.findAll(); }
  async getById(id) { return await municipioRepository.findById(id); }
  async create(data) { return await municipioRepository.create(data); }
  async update(id, data) { return await municipioRepository.update(id, data); }
  async delete(id) { return await municipioRepository.delete(id); }
}

module.exports = new MunicipioService();
