const preguntaTeoricaRepository = require('../repositories/preguntaTeoricaRepository');

class PreguntaTeoricaService {
  async getAll() { return await preguntaTeoricaRepository.findAll(); }
  async getById(id) { return await preguntaTeoricaRepository.findById(id); }
  async create(data) { return await preguntaTeoricaRepository.create(data); }
  async update(id, data) { return await preguntaTeoricaRepository.update(id, data); }
  async delete(id) { return await preguntaTeoricaRepository.delete(id); }
}

module.exports = new PreguntaTeoricaService();
