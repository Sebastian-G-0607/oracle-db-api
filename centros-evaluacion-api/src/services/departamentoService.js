const departamentoRepository = require('../repositories/departamentoRepository');

class DepartamentoService {
  async getAll() { return await departamentoRepository.findAll(); }
  async getById(id) { return await departamentoRepository.findById(id); }
  async create(data) { return await departamentoRepository.create(data); }
  async update(id, data) { return await departamentoRepository.update(id, data); }
  async delete(id) { return await departamentoRepository.delete(id); }
}

module.exports = new DepartamentoService();
