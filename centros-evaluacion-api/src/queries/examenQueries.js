module.exports = {
  getAll: 'SELECT Id, Registro_Id, Correlativo_Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id FROM proyecto_schema.Evaluacion',
  getById: 'SELECT Id, Registro_Id, Correlativo_Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id FROM proyecto_schema.Evaluacion WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Evaluacion (Registro_Id, Correlativo_Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id) VALUES (:Registro_Id, :Correlativo_Id, :Escuela_Id, :Centro_Id, :Municipio_Id, :Departamento_Id) RETURNING Id, Registro_Id, Correlativo_Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id INTO :OutId, :OutRegistro_Id, :OutCorrelativo_Id, :OutEscuela_Id, :OutCentro_Id, :OutMunicipio_Id, :OutDepartamento_Id',
  update: 'UPDATE proyecto_schema.Evaluacion SET Registro_Id = :Registro_Id, Correlativo_Id = :Correlativo_Id, Escuela_Id = :Escuela_Id, Centro_Id = :Centro_Id, Municipio_Id = :Municipio_Id, Departamento_Id = :Departamento_Id WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Evaluacion WHERE Id = :Id'
};
