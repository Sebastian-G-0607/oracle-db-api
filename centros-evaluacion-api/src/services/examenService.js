const examenRepository = require('../repositories/examenRepository');

class ExamenService {
  async getAll() { return await examenRepository.findAll(); }
  async getById(id) { return await examenRepository.findById(id); }
  async create(data) { return await examenRepository.create(data); }
  async update(id, data) { return await examenRepository.update(id, data); }
  async delete(id) { return await examenRepository.delete(id); }
}

module.exports = new ExamenService();
