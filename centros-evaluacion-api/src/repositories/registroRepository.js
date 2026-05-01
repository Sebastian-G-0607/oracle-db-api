const oracledb = require('oracledb');
const db = require('../config/db');
const registroQueries = require('../queries/registroQueries');

class RegistroRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(registroQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(registroQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows[0];
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async create(data) {
    let connection;
    try {
      connection = await db.getConnection();
      const bindVars = {
        Escuela_Id: data.ubicacion_escuela_id_escuela,
        Centro_Id: data.ubicacion_centro_id_centro,
        Municipio_Id: data.municipio_id_municipio,
        Departamento_Id: data.municipio_departamento_id_departamento,
        Fecha: new Date(data.fecha),
        TipoTramite: data.tipo_tramite,
        TipoLicencia: data.tipo_licencia,
        NombreCompleto: data.nombre_completo,
        Genero: data.genero,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutEscuela_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutCentro_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutMunicipio_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutDepartamento_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutFecha: { type: oracledb.DATE, dir: oracledb.BIND_OUT },
        OutTipoTramite: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutTipoLicencia: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutNombreCompleto: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutGenero: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(registroQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        Escuela_Id: result.outBinds.OutEscuela_Id[0],
        Centro_Id: result.outBinds.OutCentro_Id[0],
        Municipio_Id: result.outBinds.OutMunicipio_Id[0],
        Departamento_Id: result.outBinds.OutDepartamento_Id[0],
        Fecha: result.outBinds.OutFecha[0],
        TipoTramite: result.outBinds.OutTipoTramite[0],
        TipoLicencia: result.outBinds.OutTipoLicencia[0],
        NombreCompleto: result.outBinds.OutNombreCompleto[0],
        Genero: result.outBinds.OutGenero[0]
      };
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async update(id, data) {
    let connection;
    try {
      connection = await db.getConnection();
      const bindVars = { Id: id, 
        Escuela_Id: data.ubicacion_escuela_id_escuela,
        Centro_Id: data.ubicacion_centro_id_centro,
        Municipio_Id: data.municipio_id_municipio,
        Departamento_Id: data.municipio_departamento_id_departamento,
        Fecha: new Date(data.fecha),
        TipoTramite: data.tipo_tramite,
        TipoLicencia: data.tipo_licencia,
        NombreCompleto: data.nombre_completo,
        Genero: data.genero
      };
      const result = await connection.execute(registroQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(registroQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new RegistroRepository();
