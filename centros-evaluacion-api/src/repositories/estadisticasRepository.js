const oracledb = require('oracledb');
const db = require('../config/db');
const estadisticasQueries = require('../queries/estadisticasQueries');

class EstadisticasRepository {
    async getEstadisticas(centroId, escuelaId) {
        let connection;
        try {
            connection = await db.getConnection();
            const result = await connection.execute(
                estadisticasQueries.getEstadisticasByCentroAndEscuela,
                { centroId, escuelaId },
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );
            return result.rows[0] || null;
        } finally {
            if (connection) {
                try { await connection.close(); } catch (err) { console.error(err); }
            }
        }
    }

    async getRankingEvaluaciones() {
        let connection;
        try {
            connection = await db.getConnection();
            const result = await connection.execute(
                estadisticasQueries.getRankingEvaluaciones,
                {},
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );
            return result.rows;
        } finally {
            if (connection) {
                try { await connection.close(); } catch (err) { console.error(err); }
            }
        }
    }

    async getPreguntaMenoresAciertos() {
        let connection;
        try {
            connection = await db.getConnection();
            const result = await connection.execute(
                estadisticasQueries.getPreguntaMenoresAciertos,
                {},
                { outFormat: oracledb.OUT_FORMAT_OBJECT }
            );
            return result.rows[0] || null;
        } finally {
            if (connection) {
                try { await connection.close(); } catch (err) { console.error(err); }
            }
        }
    }
}

module.exports = new EstadisticasRepository();
