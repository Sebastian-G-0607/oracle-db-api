const { z } = require('zod');

const municipioSchema = z.object({
  nombre: z.string({ required_error: 'nombre requerido' }).min(1),
  codigo: z.string({ required_error: 'codigo requerido' }).min(1),
  departamento_id_departamento: z.number({ required_error: 'departamento_id_departamento requerido' })
});

module.exports = { municipioSchema };
