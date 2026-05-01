const oracledb = require('oracledb');
const db = require('../config/db');
const ubicacionQueries = require('../queries/ubicacionQueries');

class UbicacionRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(ubicacionQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(ubicacionQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        Escuela_Id: data.escuela_id_escuela,
        Centro_Id: data.centro_id_centro,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutEscuela_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutCentro_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(ubicacionQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        Escuela_Id: result.outBinds.OutEscuela_Id[0],
        Centro_Id: result.outBinds.OutCentro_Id[0]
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
        Escuela_Id: data.escuela_id_escuela,
        Centro_Id: data.centro_id_centro
      };
      const result = await connection.execute(ubicacionQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(ubicacionQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new UbicacionRepository();
