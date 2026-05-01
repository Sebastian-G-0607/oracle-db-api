const respuestaPracticoUsuarioService = require('../services/respuestaPracticoUsuarioService');
const { respuestaPracticoUsuarioSchema } = require('../schemas/respuestaPracticoUsuarioSchema');

class RespuestaPracticoUsuarioController {
  async getAll(req, res) {
    try {
      const items = await respuestaPracticoUsuarioService.getAll();
      res.status(200).json(items);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async getById(req, res) {
    try {
      const item = await respuestaPracticoUsuarioService.getById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Item no encontrado' });
      res.status(200).json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async create(req, res) {
    try {
      const validatedData = respuestaPracticoUsuarioSchema.parse(req.body);
      const newItem = await respuestaPracticoUsuarioService.create(validatedData);
      res.status(201).json(newItem);
    } catch (error) {
      if (error.name === 'ZodError') return res.status(400).json({ errors: error.errors });
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async update(req, res) {
    try {
      const validatedData = respuestaPracticoUsuarioSchema.parse(req.body);
      const rowsAffected = await respuestaPracticoUsuarioService.update(req.params.id, validatedData);
      if (rowsAffected === 0) return res.status(404).json({ message: 'Item no encontrado' });
      res.status(200).json({ message: 'Actualizado exitosamente' });
    } catch (error) {
      if (error.name === 'ZodError') return res.status(400).json({ errors: error.errors });
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async delete(req, res) {
    try {
      const rowsAffected = await respuestaPracticoUsuarioService.delete(req.params.id);
      if (rowsAffected === 0) return res.status(404).json({ message: 'Item no encontrado' });
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}

module.exports = new RespuestaPracticoUsuarioController();
