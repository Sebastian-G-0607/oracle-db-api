const respuestaUsuarioRepository = require('../repositories/respuestaUsuarioRepository');

class RespuestaUsuarioService {
  async getAll() { return await respuestaUsuarioRepository.findAll(); }
  async getById(id) { return await respuestaUsuarioRepository.findById(id); }
  async create(data) { return await respuestaUsuarioRepository.create(data); }
  async update(id, data) { return await respuestaUsuarioRepository.update(id, data); }
  async delete(id) { return await respuestaUsuarioRepository.delete(id); }
}

module.exports = new RespuestaUsuarioService();
