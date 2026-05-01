const { z } = require('zod');

const instruccionPracticaSchema = z.object({
  pregunta_texto: z.string({ required_error: 'pregunta_texto requerido' }).min(1),
  punteo: z.number({ required_error: 'punteo requerido' })
});

module.exports = { instruccionPracticaSchema };
