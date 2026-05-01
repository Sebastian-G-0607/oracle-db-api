const { z } = require('zod');

const departamentoSchema = z.object({
  nombre: z.string({ required_error: 'nombre requerido' }).min(1),
  codigo: z.string({ required_error: 'codigo requerido' }).min(1)
});

module.exports = { departamentoSchema };
