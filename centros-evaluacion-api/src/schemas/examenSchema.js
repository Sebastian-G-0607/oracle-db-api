const { z } = require('zod');

const examenSchema = z.object({
  registro_id_registro: z.number({ required_error: 'registro_id_registro requerido' }),
  correlativo_id_correlativo: z.number({ required_error: 'correlativo_id_correlativo requerido' }),
  registro_id_escuela: z.number({ required_error: 'registro_id_escuela requerido' }),
  registro_id_centro: z.number({ required_error: 'registro_id_centro requerido' }),
  registro_municipio_id_municipio: z.number({ required_error: 'registro_municipio_id_municipio requerido' }),
  registro_municipio_departamento_id_departamento: z.number({ required_error: 'registro_municipio_departamento_id_departamento requerido' })
});

module.exports = { examenSchema };
