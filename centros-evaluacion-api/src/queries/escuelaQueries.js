module.exports = {
  getAll: 'SELECT Id, Nombre, Direccion, Acuerdo FROM proyecto_schema.Escuela',
  getById: 'SELECT Id, Nombre, Direccion, Acuerdo FROM proyecto_schema.Escuela WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Escuela (Nombre, Direccion, Acuerdo) VALUES (:Nombre, :Direccion, :Acuerdo) RETURNING Id, Nombre, Direccion, Acuerdo INTO :OutId, :OutNombre, :OutDireccion, :OutAcuerdo',
  update: 'UPDATE proyecto_schema.Escuela SET Nombre = :Nombre, Direccion = :Direccion, Acuerdo = :Acuerdo WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Escuela WHERE Id = :Id'
};
