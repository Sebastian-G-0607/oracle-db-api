module.exports = {
  getAll: 'SELECT Id, PreguntaTeorica_Id, Evaluacion_Id, Respuesta FROM proyecto_schema.EvaluacionPTeoricas',
  getById: 'SELECT Id, PreguntaTeorica_Id, Evaluacion_Id, Respuesta FROM proyecto_schema.EvaluacionPTeoricas WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.EvaluacionPTeoricas (PreguntaTeorica_Id, Evaluacion_Id, Respuesta) VALUES (:PreguntaTeorica_Id, :Evaluacion_Id, :Respuesta) RETURNING Id, PreguntaTeorica_Id, Evaluacion_Id, Respuesta INTO :OutId, :OutPreguntaTeorica_Id, :OutEvaluacion_Id, :OutRespuesta',
  update: 'UPDATE proyecto_schema.EvaluacionPTeoricas SET PreguntaTeorica_Id = :PreguntaTeorica_Id, Evaluacion_Id = :Evaluacion_Id, Respuesta = :Respuesta WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.EvaluacionPTeoricas WHERE Id = :Id'
};
