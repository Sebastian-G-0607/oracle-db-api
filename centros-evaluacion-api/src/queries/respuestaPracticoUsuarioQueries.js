module.exports = {
  getAll: 'SELECT Id, InstruccionPractica_Id, Evaluacion_Id, Nota FROM proyecto_schema.EvaluacionPPracticas',
  getById: 'SELECT Id, InstruccionPractica_Id, Evaluacion_Id, Nota FROM proyecto_schema.EvaluacionPPracticas WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.EvaluacionPPracticas (InstruccionPractica_Id, Evaluacion_Id, Nota) VALUES (:InstruccionPractica_Id, :Evaluacion_Id, :Nota) RETURNING Id, InstruccionPractica_Id, Evaluacion_Id, Nota INTO :OutId, :OutInstruccionPractica_Id, :OutEvaluacion_Id, :OutNota',
  update: 'UPDATE proyecto_schema.EvaluacionPPracticas SET InstruccionPractica_Id = :InstruccionPractica_Id, Evaluacion_Id = :Evaluacion_Id, Nota = :Nota WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.EvaluacionPPracticas WHERE Id = :Id'
};
