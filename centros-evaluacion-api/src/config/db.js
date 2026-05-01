const oracledb = require('oracledb');
require('dotenv').config();

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectString: `${process.env.DB_SERVER}/${process.env.DB_CENTROS_EVALUACION}`
};

async function getConnection() {
  try {
    return await oracledb.getConnection(dbConfig);
  } catch (error) {
    console.error('Error connecting to Oracle DB:', error);
    throw error;
  }
}

module.exports = {
  getConnection,
};
