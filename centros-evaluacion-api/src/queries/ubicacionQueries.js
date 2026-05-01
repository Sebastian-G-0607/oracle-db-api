module.exports = {
  getAll: 'SELECT Id, Escuela_Id, Centro_Id FROM proyecto_schema.CentroEvaluacion',
  getById: 'SELECT Id, Escuela_Id, Centro_Id FROM proyecto_schema.CentroEvaluacion WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.CentroEvaluacion (Escuela_Id, Centro_Id) VALUES (:Escuela_Id, :Centro_Id) RETURNING Id, Escuela_Id, Centro_Id INTO :OutId, :OutEscuela_Id, :OutCentro_Id',
  update: 'UPDATE proyecto_schema.CentroEvaluacion SET Escuela_Id = :Escuela_Id, Centro_Id = :Centro_Id WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.CentroEvaluacion WHERE Id = :Id'
};
