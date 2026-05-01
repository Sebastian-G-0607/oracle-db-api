const oracledb = require('oracledb');
const db = require('../config/db');
const preguntaTeoricaQueries = require('../queries/preguntaTeoricaQueries');

class PreguntaTeoricaRepository {
  async findAll() {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(preguntaTeoricaQueries.getAll, [], { outFormat: oracledb.OUT_FORMAT_OBJECT });
      return result.rows;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async findById(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(preguntaTeoricaQueries.getById, { Id: id }, { outFormat: oracledb.OUT_FORMAT_OBJECT });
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
        RespuestaA: data.respuesta_a,
        RespuestaB: data.respuesta_b,
        RespuestaC: data.respuesta_c,
        RespuestaD: data.respuesta_d,
        RespuestaCorrecta: data.respuesta_correcta,
        OutId: { type: oracledb.NUMBER, dir: oracledb.BIND_OUT },
        OutPreguntaTexto: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutRespuestaA: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutRespuestaB: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutRespuestaC: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutRespuestaD: { type: oracledb.STRING, dir: oracledb.BIND_OUT },
        OutRespuestaCorrecta: { type: oracledb.STRING, dir: oracledb.BIND_OUT }
      };
      const result = await connection.execute(preguntaTeoricaQueries.create, bindVars, { autoCommit: true, outFormat: oracledb.OUT_FORMAT_OBJECT });
      return {
        ID: result.outBinds.OutId[0],
        PreguntaTexto: result.outBinds.OutPreguntaTexto[0],
        RespuestaA: result.outBinds.OutRespuestaA[0],
        RespuestaB: result.outBinds.OutRespuestaB[0],
        RespuestaC: result.outBinds.OutRespuestaC[0],
        RespuestaD: result.outBinds.OutRespuestaD[0],
        RespuestaCorrecta: result.outBinds.OutRespuestaCorrecta[0]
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
        RespuestaA: data.respuesta_a,
        RespuestaB: data.respuesta_b,
        RespuestaC: data.respuesta_c,
        RespuestaD: data.respuesta_d,
        RespuestaCorrecta: data.respuesta_correcta
      };
      const result = await connection.execute(preguntaTeoricaQueries.update, bindVars, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }

  async delete(id) {
    let connection;
    try {
      connection = await db.getConnection();
      const result = await connection.execute(preguntaTeoricaQueries.delete, { Id: id }, { autoCommit: true });
      return result.rowsAffected;
    } finally {
      if (connection) { try { await connection.close(); } catch (err) { console.error(err); } }
    }
  }
}

module.exports = new PreguntaTeoricaRepository();
