const registroRepository = require('../repositories/registroRepository');

class RegistroService {
  async getAll() { return await registroRepository.findAll(); }
  async getById(id) { return await registroRepository.findById(id); }
  async create(data) { return await registroRepository.create(data); }
  async update(id, data) { return await registroRepository.update(id, data); }
  async delete(id) { return await registroRepository.delete(id); }
}

module.exports = new RegistroService();
