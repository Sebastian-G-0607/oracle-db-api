const { z } = require('zod');

const respuestaPracticoUsuarioSchema = z.object({
  pregunta_practico_id_pregunta_practico: z.number({ required_error: 'pregunta_practico_id_pregunta_practico requerido' }),
  examen_id_examen: z.number({ required_error: 'examen_id_examen requerido' }),
  nota: z.number({ required_error: 'nota requerido' })
});

module.exports = { respuestaPracticoUsuarioSchema };
