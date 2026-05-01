const oracledb = require('oracledb');
const db = require('../config/db');
const escuelaQueries = require('../queries/escuelaQueries');

class EscuelaRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(escuelaQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(escuelaQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        Nombre: data.nombre,
        Direccion: data.direccion,
        Acuerdo: data.acuerdo,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutNombre: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutDireccion: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutAcuerdo: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(escuelaQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        Nombre: result.outBinds.OutNombre[0],
        Direccion: result.outBinds.OutDireccion[0],
        Acuerdo: result.outBinds.OutAcuerdo[0]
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
        Nombre: data.nombre,
        Direccion: data.direccion,
        Acuerdo: data.acuerdo
      };
      const result = await connection.execute(escuelaQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(escuelaQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new EscuelaRepository();
