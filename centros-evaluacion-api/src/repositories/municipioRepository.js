const oracledb = require('oracledb');
const db = require('../config/db');
const municipioQueries = require('../queries/municipioQueries');

class MunicipioRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(municipioQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(municipioQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        Codigo: data.codigo,
        Departamento_Id: data.departamento_id_departamento,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutNombre: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutCodigo: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutDepartamento_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(municipioQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        Nombre: result.outBinds.OutNombre[0],
        Codigo: result.outBinds.OutCodigo[0],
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
        Nombre: data.nombre,
        Codigo: data.codigo,
        Departamento_Id: data.departamento_id_departamento
      };
      const result = await connection.execute(municipioQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(municipioQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new MunicipioRepository();
