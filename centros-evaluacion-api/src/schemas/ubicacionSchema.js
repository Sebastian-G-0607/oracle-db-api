const { z } = require('zod');

const ubicacionSchema = z.object({
  escuela_id_escuela: z.number({ required_error: 'escuela_id_escuela requerido' }),
  centro_id_centro: z.number({ required_error: 'centro_id_centro requerido' })
});

module.exports = { ubicacionSchema };
