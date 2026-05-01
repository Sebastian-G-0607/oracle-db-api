const oracledb = require('oracledb');
const db = require('../config/db');
const examenQueries = require('../queries/examenQueries');

class ExamenRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(examenQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(examenQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        Registro_Id: data.registro_id_registro,
        Correlativo_Id: data.correlativo_id_correlativo,
        Escuela_Id: data.registro_id_escuela,
        Centro_Id: data.registro_id_centro,
        Municipio_Id: data.registro_municipio_id_municipio,
        Departamento_Id: data.registro_municipio_departamento_id_departamento,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutRegistro_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutCorrelativo_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutEscuela_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutCentro_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutMunicipio_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutDepartamento_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(examenQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        Registro_Id: result.outBinds.OutRegistro_Id[0],
        Correlativo_Id: result.outBinds.OutCorrelativo_Id[0],
        Escuela_Id: result.outBinds.OutEscuela_Id[0],
        Centro_Id: result.outBinds.OutCentro_Id[0],
        Municipio_Id: result.outBinds.OutMunicipio_Id[0],
        Departamento_Id: result.outBinds.OutDepartamento_Id[0]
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
        Registro_Id: data.registro_id_registro,
        Correlativo_Id: data.correlativo_id_correlativo,
        Escuela_Id: data.registro_id_escuela,
        Centro_Id: data.registro_id_centro,
        Municipio_Id: data.registro_municipio_id_municipio,
        Departamento_Id: data.registro_municipio_departamento_id_departamento
      };
      const result = await connection.execute(examenQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(examenQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new ExamenRepository();
