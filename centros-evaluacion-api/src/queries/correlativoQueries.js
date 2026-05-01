module.exports = {
  getAll: 'SELECT Id, Fecha, No_Examen FROM proyecto_schema.Correlativo',
  getById: 'SELECT Id, Fecha, No_Examen FROM proyecto_schema.Correlativo WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Correlativo (Fecha, No_Examen) VALUES (:Fecha, :No_Examen) RETURNING Id, Fecha, No_Examen INTO :OutId, :OutFecha, :OutNo_Examen',
  update: 'UPDATE proyecto_schema.Correlativo SET Fecha = :Fecha, No_Examen = :No_Examen WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Correlativo WHERE Id = :Id'
};
