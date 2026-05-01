module.exports = {
  getAll: 'SELECT Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id, Fecha, TipoTramite, TipoLicencia, NombreCompleto, Genero FROM proyecto_schema.Registro',
  getById: 'SELECT Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id, Fecha, TipoTramite, TipoLicencia, NombreCompleto, Genero FROM proyecto_schema.Registro WHERE Id = :Id',
  create: 'INSERT INTO proyecto_schema.Registro (Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id, Fecha, TipoTramite, TipoLicencia, NombreCompleto, Genero) VALUES (:Escuela_Id, :Centro_Id, :Municipio_Id, :Departamento_Id, :Fecha, :TipoTramite, :TipoLicencia, :NombreCompleto, :Genero) RETURNING Id, Escuela_Id, Centro_Id, Municipio_Id, Departamento_Id, Fecha, TipoTramite, TipoLicencia, NombreCompleto, Genero INTO :OutId, :OutEscuela_Id, :OutCentro_Id, :OutMunicipio_Id, :OutDepartamento_Id, :OutFecha, :OutTipoTramite, :OutTipoLicencia, :OutNombreCompleto, :OutGenero',
  update: 'UPDATE proyecto_schema.Registro SET Escuela_Id = :Escuela_Id, Centro_Id = :Centro_Id, Municipio_Id = :Municipio_Id, Departamento_Id = :Departamento_Id, Fecha = :Fecha, TipoTramite = :TipoTramite, TipoLicencia = :TipoLicencia, NombreCompleto = :NombreCompleto, Genero = :Genero WHERE Id = :Id',
  delete: 'DELETE FROM proyecto_schema.Registro WHERE Id = :Id'
};
