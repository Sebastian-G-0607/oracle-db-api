const { z } = require('zod');

const preguntaTeoricaSchema = z.object({
  pregunta_texto: z.string({ required_error: 'pregunta_texto requerido' }).min(1),
  respuesta_a: z.string({ required_error: 'respuesta_a requerido' }).min(1),
  respuesta_b: z.string({ required_error: 'respuesta_b requerido' }).min(1),
  respuesta_c: z.string({ required_error: 'respuesta_c requerido' }).min(1),
  respuesta_d: z.string({ required_error: 'respuesta_d requerido' }).min(1),
  respuesta_correcta: z.string({ required_error: 'respuesta_correcta requerido' }).min(1)
});

module.exports = { preguntaTeoricaSchema };
