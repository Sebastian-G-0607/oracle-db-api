const { z } = require('zod');

const centroSchema = z.object({
  nombre: z.string({ required_error: 'El nombre es requerido' })
    .min(1, 'El Nombre no puede estar vacío')
    .max(50, 'El Nombre no puede exceder los 50 caracteres')
});

module.exports = {
  centroSchema
};
