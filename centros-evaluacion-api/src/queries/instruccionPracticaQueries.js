module.exports = {
  getAll: 'SELECT Id, PreguntaTexto, Punteo FROM proyecto_schema.InstruccionPractica',
  getById: 'SELECT Id, PreguntaTexto, Punteo FROM proyecto_schema.InstruccionPractica WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.InstruccionPractica (PreguntaTexto, Punteo) VALUES (:PreguntaTexto, :Punteo) RETURNING Id, PreguntaTexto, Punteo INTO :OutId, :OutPreguntaTexto, :OutPunteo',
  update: 'UPDATE proyecto_schema.InstruccionPractica SET PreguntaTexto = :PreguntaTexto, Punteo = :Punteo WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.InstruccionPractica WHERE Id = :Id'
};
