const correlativoRepository = require('../repositories/correlativoRepository');

class CorrelativoService {
  async getAll() { return await correlativoRepository.findAll(); }
  async getById(id) { return await correlativoRepository.findById(id); }
  async create(data) { return await correlativoRepository.create(data); }
  async update(id, data) { return await correlativoRepository.update(id, data); }
  async delete(id) { return await correlativoRepository.delete(id); }
}

module.exports = new CorrelativoService();
