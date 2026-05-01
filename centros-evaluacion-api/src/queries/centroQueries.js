module.exports = {
  getAll: 'SELECT Id, Nombre FROM proyecto_schema.Centro',
  getById: 'SELECT Id, Nombre FROM proyecto_schema.Centro WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Centro (Nombre) VALUES (:Nombre) RETURNING Id, Nombre INTO :OutId, :OutNombre',
  update: 'UPDATE proyecto_schema.Centro SET Nombre = :Nombre WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Centro WHERE Id = :Id'
};
