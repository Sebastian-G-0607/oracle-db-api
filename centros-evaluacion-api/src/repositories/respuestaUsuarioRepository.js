const oracledb = require('oracledb');
const db = require('../config/db');
const respuestaUsuarioQueries = require('../queries/respuestaUsuarioQueries');

class RespuestaUsuarioRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(respuestaUsuarioQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(respuestaUsuarioQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        PreguntaTeorica_Id: data.pregunta_id_pregunta,
        Evaluacion_Id: data.examen_id_examen,
        Respuesta: data.respuesta,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutPreguntaTeorica_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutEvaluacion_Id: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutRespuesta: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(respuestaUsuarioQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        PreguntaTeorica_Id: result.outBinds.OutPreguntaTeorica_Id[0],
        Evaluacion_Id: result.outBinds.OutEvaluacion_Id[0],
        Respuesta: result.outBinds.OutRespuesta[0]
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
        PreguntaTeorica_Id: data.pregunta_id_pregunta,
        Evaluacion_Id: data.examen_id_examen,
        Respuesta: data.respuesta
      };
      const result = await connection.execute(respuestaUsuarioQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(respuestaUsuarioQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new RespuestaUsuarioRepository();
