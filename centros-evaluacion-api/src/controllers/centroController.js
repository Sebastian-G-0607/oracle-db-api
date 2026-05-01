const centroService = require('../services/centroService');
const { centroSchema } = require('../schemas/centroSchema');

class CentroController {
  async getAll(req, res) {
    try {
      const centros = await centroService.getAllCentros();
      res.status(200).json(centros);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async getById(req, res) {
    try {
      const centro = await centroService.getCentroById(req.params.id);
      if (!centro) {
        return res.status(404).json({ message: 'Centro no encontrado' });
      }
      res.status(200).json(centro);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async create(req, res) {
    try {
      const validatedData = centroSchema.parse(req.body);
      const newCentro = await centroService.createCentro(validatedData);
      res.status(201).json(newCentro);
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ errors: error.errors });
      }
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async update(req, res) {
    try {
      const validatedData = centroSchema.parse(req.body);
      const rowsAffected = await centroService.updateCentro(req.params.id, validatedData);
      if (rowsAffected === 0) {
        return res.status(404).json({ message: 'Centro no encontrado' });
      }
      res.status(200).json({ message: 'Centro actualizado exitosamente' });
    } catch (error) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ errors: error.errors });
      }
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  async delete(req, res) {
    try {
      const rowsAffected = await centroService.deleteCentro(req.params.id);
      if (rowsAffected === 0) {
        return res.status(404).json({ message: 'Centro no encontrado' });
      }
      res.status(204).send(); // 204 No Content para eliminación exitosa
    } catch (error) {
      console.error(error);
      if (error.errorNum === 2292) {
        return res.status(409).json({ message: 'No se puede eliminar porque tiene datos asociados.' });
      }
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}

module.exports = new CentroController();
