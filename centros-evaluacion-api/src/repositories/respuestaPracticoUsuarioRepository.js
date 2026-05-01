const oracledb = require('oracledb');
const db = require('../config/db');
const respuestaPracticoUsuarioQueries = require('../queries/respuestaPracticoUsuarioQueries');

class RespuestaPracticoUsuarioRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(respuestaPracticoUsuarioQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(respuestaPracticoUsuarioQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        InstruccionPractica_Id: data.pregunta_practico_id_pregunta_practico,
        Evaluacion_Id: data.examen_id_examen,
        Nota: data.nota,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutInstruccionPractica_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutEvaluacion_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutNota: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(respuestaPracticoUsuarioQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        InstruccionPractica_Id: result.outBinds.OutInstruccionPractica_Id[0],
        Evaluacion_Id: result.outBinds.OutEvaluacion_Id[0],
        Nota: result.outBinds.OutNota[0]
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
        InstruccionPractica_Id: data.pregunta_practico_id_pregunta_practico,
        Evaluacion_Id: data.examen_id_examen,
        Nota: data.nota
      };
      const result = await connection.execute(respuestaPracticoUsuarioQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(respuestaPracticoUsuarioQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new RespuestaPracticoUsuarioRepository();
