const oracledb = require('oracledb');
const db = require('../config/db');
const centroQueries = require('../queries/centroQueries');

class CentroRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(centroQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) {
         try { await connection.close(); } catch (err) { console.error(err); }
      }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(centroQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows[0];
    } finally {
      if (connection) {
         try { await connection.close(); } catch (err) { console.error(err); }
      }
    }
  }

  async create(data) {
    let connection;
    try {
      connection = await db.getConnection();
      const options = {
        autoCommit: true,
        outFormat: oracledb.OUT_FORMAT_OBJECT
      };
      const bindVars = {
        Nombre: data.nombre,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutNombre: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(centroQueries.create, bindVars, options);
      return {
        ID: result.outBinds.OutId[0],
        NOMBRE: result.outBinds.OutNombre[0]
      };
    } finally {
      if (connection) {
         try { await connection.close(); } catch (err) { console.error(err); }
      }
    }
  }

  async update(id, data) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(
        centroQueries.update,
        { Nombre: data.nombre, Id: id },
        { autoCommit: true }
      );
      return result.rowsAffected;
    } finally {
      if (connection) {
         try { await connection.close(); } catch (err) { console.error(err); }
      }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(centroQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) {
         try { await connection.close(); } catch (err) { console.error(err); }
      }
    }
  }
}

module.exports = new CentroRepository();
