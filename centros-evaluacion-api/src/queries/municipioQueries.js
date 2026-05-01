module.exports = {
  getAll: 'SELECT Id, Nombre, Codigo, Departamento_Id FROM proyecto_schema.Municipio',
  getById: 'SELECT Id, Nombre, Codigo, Departamento_Id FROM proyecto_schema.Municipio WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Municipio (Nombre, Codigo, Departamento_Id) VALUES (:Nombre, :Codigo, :Departamento_Id) RETURNING Id, Nombre, Codigo, Departamento_Id INTO :OutId, :OutNombre, :OutCodigo, :OutDepartamento_Id',
  update: 'UPDATE proyecto_schema.Municipio SET Nombre = :Nombre, Codigo = :Codigo, Departamento_Id = :Departamento_Id WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Municipio WHERE Id = :Id'
};
