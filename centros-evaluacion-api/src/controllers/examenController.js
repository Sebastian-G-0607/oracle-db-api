const examenService = require('../services/examenService');
const { examenSchema } = require('../schemas/examenSchema');

class ExamenController {
  async getAll(req, res) {
    try {
      const items = await examenService.getAll();
      res.status(200).json(items);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async getById(req, res) {
    try {
      const item = await examenService.getById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Item no encontrado' });
      res.status(200).json(item);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async create(req, res) {
    try {
      const validatedData = examenSchema.parse(req.body);
      const newItem = await examenService.create(validatedData);
      res.status(201).json(newItem);
    } catch (error) {
      if (error.name === 'ZodError') return res.status(400).json({ errors: error.errors });
      console.error(error);
      
      // Capturar violacion de llaves unicas (Unique Constraint)
      if (error.errorNum === 1) {
        return res.status(409).json({ message: 'El registro ya existe. Hay un conflicto de datos duplicados.' });
      }

      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async update(req, res) {
    try {
      const validatedData = examenSchema.parse(req.body);
      const rowsAffected = await examenService.update(req.params.id, validatedData);
      if (rowsAffected === 0) return res.status(404).json({ message: 'Item no encontrado' });
      res.status(200).json({ message: 'Actualizado exitosamente' });
    } catch (error) {
      if (error.name === 'ZodError') return res.status(400).json({ errors: error.errors });
      console.error(error);

      // Capturar violacion de llaves unicas (Unique Constraint)
      if (error.errorNum === 1) {
        return res.status(409).json({ message: 'Los datos de la actualización entran en conflicto con un registro ya existente.' });
      }

      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
  async delete(req, res) {
    try {
      const rowsAffected = await examenService.delete(req.params.id);
      if (rowsAffected === 0) return res.status(404).json({ message: 'Item no encontrado' });
      res.status(204).send();
    } catch (error) {
      console.error(error);
      if (error.errorNum === 2292) {
        return res.status(409).json({ message: 'No se puede eliminar porque tiene datos asociados.' });
      }
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}

module.exports = new ExamenController();
