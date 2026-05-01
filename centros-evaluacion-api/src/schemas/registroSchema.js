const { z } = require('zod');

const registroSchema = z.object({
  ubicacion_escuela_id_escuela: z.number({ required_error: 'ubicacion_escuela_id_escuela requerido' }),
  ubicacion_centro_id_centro: z.number({ required_error: 'ubicacion_centro_id_centro requerido' }),
  municipio_id_municipio: z.number({ required_error: 'municipio_id_municipio requerido' }),
  municipio_departamento_id_departamento: z.number({ required_error: 'municipio_departamento_id_departamento requerido' }),
  fecha: z.string({ required_error: 'fecha requerido' }).min(1),
  tipo_tramite: z.string({ required_error: 'tipo_tramite requerido' }).min(1),
  tipo_licencia: z.string({ required_error: 'tipo_licencia requerido' }).min(1),
  nombre_completo: z.string({ required_error: 'nombre_completo requerido' }).min(1),
  genero: z.string({ required_error: 'genero requerido' }).min(1)
});

module.exports = { registroSchema };
