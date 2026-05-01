const instruccionPracticaRepository = require('../repositories/instruccionPracticaRepository');

class InstruccionPracticaService {
  async getAll() { return await instruccionPracticaRepository.findAll(); }
  async getById(id) { return await instruccionPracticaRepository.findById(id); }
  async create(data) { return await instruccionPracticaRepository.create(data); }
  async update(id, data) { return await instruccionPracticaRepository.update(id, data); }
  async delete(id) { return await instruccionPracticaRepository.delete(id); }
}

module.exports = new InstruccionPracticaService();
