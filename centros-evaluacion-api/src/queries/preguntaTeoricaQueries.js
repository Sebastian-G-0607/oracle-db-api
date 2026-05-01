module.exports = {
  getAll: 'SELECT Id, PreguntaTexto, RespuestaA, RespuestaB, RespuestaC, RespuestaD, RespuestaCorrecta FROM proyecto_schema.PreguntaTeorica',
  getById: 'SELECT Id, PreguntaTexto, RespuestaA, RespuestaB, RespuestaC, RespuestaD, RespuestaCorrecta FROM proyecto_schema.PreguntaTeorica WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.PreguntaTeorica (PreguntaTexto, RespuestaA, RespuestaB, RespuestaC, RespuestaD, RespuestaCorrecta) VALUES (:PreguntaTexto, :RespuestaA, :RespuestaB, :RespuestaC, :RespuestaD, :RespuestaCorrecta) RETURNING Id, PreguntaTexto, RespuestaA, RespuestaB, RespuestaC, RespuestaD, RespuestaCorrecta INTO :OutId, :OutPreguntaTexto, :OutRespuestaA, :OutRespuestaB, :OutRespuestaC, :OutRespuestaD, :OutRespuestaCorrecta',
  update: 'UPDATE proyecto_schema.PreguntaTeorica SET PreguntaTexto = :PreguntaTexto, RespuestaA = :RespuestaA, RespuestaB = :RespuestaB, RespuestaC = :RespuestaC, RespuestaD = :RespuestaD, RespuestaCorrecta = :RespuestaCorrecta WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.PreguntaTeorica WHERE Id = :Id'
};
