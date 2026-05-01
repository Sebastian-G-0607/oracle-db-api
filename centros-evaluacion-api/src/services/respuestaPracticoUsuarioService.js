const respuestaPracticoUsuarioRepository = require('../repositories/respuestaPracticoUsuarioRepository');

class RespuestaPracticoUsuarioService {
  async getAll() { return await respuestaPracticoUsuarioRepository.findAll(); }
  async getById(id) { return await respuestaPracticoUsuarioRepository.findById(id); }
  async create(data) { return await respuestaPracticoUsuarioRepository.create(data); }
  async update(id, data) { return await respuestaPracticoUsuarioRepository.update(id, data); }
  async delete(id) { return await respuestaPracticoUsuarioRepository.delete(id); }
}

module.exports = new RespuestaPracticoUsuarioService();
