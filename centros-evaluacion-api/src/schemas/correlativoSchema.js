const { z } = require('zod');

const correlativoSchema = z.object({
  fecha: z.string({ required_error: 'fecha requerido' }).min(1),
  no_examen: z.number({ required_error: 'no_examen requerido' })
});

module.exports = { correlativoSchema };
