module.exports = {
  getAll: 'SELECT Id, Nombre, Codigo FROM proyecto_schema.Departamento',
  getById: 'SELECT Id, Nombre, Codigo FROM proyecto_schema.Departamento WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Departamento (Nombre, Codigo) VALUES (:Nombre, :Codigo) RETURNING Id, Nombre, Codigo INTO :OutId, :OutNombre, :OutCodigo',
  update: 'UPDATE proyecto_schema.Departamento SET Nombre = :Nombre, Codigo = :Codigo WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Departamento WHERE Id = :Id'
};
