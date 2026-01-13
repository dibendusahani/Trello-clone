const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: process.env.DB_WAITFORCONNECTIONS === 'true',
  connectionLimit: parseInt(process.env.DB_CONNECTIONLIMIT),
  queueLimit: parseInt(process.env.DB_QUEUELIMIT),
  enableKeepAlive: true,
  keepAliveInitialDelayMs: 0,
});

module.exports = pool;
