const { z } = require('zod');

const respuestaUsuarioSchema = z.object({
  pregunta_id_pregunta: z.number({ required_error: 'pregunta_id_pregunta requerido' }),
  examen_id_examen: z.number({ required_error: 'examen_id_examen requerido' }),
  respuesta: z.string({ required_error: 'respuesta requerido' }).min(1)
});

module.exports = { respuestaUsuarioSchema };
