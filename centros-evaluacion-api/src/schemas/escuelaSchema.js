const { z } = require('zod');

const escuelaSchema = z.object({
  nombre: z.string({ required_error: 'nombre requerido' }).min(1),
  direccion: z.string({ required_error: 'direccion requerido' }).min(1),
  acuerdo: z.string({ required_error: 'acuerdo requerido' }).min(1)
});

module.exports = { escuelaSchema };
