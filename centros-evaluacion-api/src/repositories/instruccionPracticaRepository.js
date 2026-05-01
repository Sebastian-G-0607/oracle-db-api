const oracledb = require('oracledb');
const db = require('../config/db');
const instruccionPracticaQueries = require('../queries/instruccionPracticaQueries');

class InstruccionPracticaRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(instruccionPracticaQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(instruccionPracticaQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        PreguntaTexto: data.pregunta_texto,
        Punteo: data.punteo,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutPreguntaTexto: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutPunteo: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(instruccionPracticaQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        PreguntaTexto: result.outBinds.OutPreguntaTexto[0],
        Punteo: result.outBinds.OutPunteo[0]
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
        PreguntaTexto: data.pregunta_texto,
        Punteo: data.punteo
      };
      const result = await connection.execute(instruccionPracticaQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(instruccionPracticaQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new InstruccionPracticaRepository();
