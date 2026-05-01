const oracledb = require('oracledb');
const db = require('../config/db');
const correlativoQueries = require('../queries/correlativoQueries');

class CorrelativoRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(correlativoQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(correlativoQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        Fecha: new Date(data.fecha),
        No_Examen: data.no_examen,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutFecha: { type: oracledb.DATE, dir: oracledb.BIND_OUT },
        OutNo_Examen: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(correlativoQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        Fecha: result.outBinds.OutFecha[0],
        No_Examen: result.outBinds.OutNo_Examen[0]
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
        Fecha: new Date(data.fecha),
        No_Examen: data.no_examen
      };
      const result = await connection.execute(correlativoQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(correlativoQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new CorrelativoRepository();
