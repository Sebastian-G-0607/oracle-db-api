const escuelaRepository = require('../repositories/escuelaRepository');

class EscuelaService {
  async getAll() { return await escuelaRepository.findAll(); }
  async getById(id) { return await escuelaRepository.findById(id); }
  async create(data) { return await escuelaRepository.create(data); }
  async update(id, data) { return await escuelaRepository.update(id, data); }
  async delete(id) { return await escuelaRepository.delete(id); }
}

module.exports = new EscuelaService();
