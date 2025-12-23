// 📁 CARPETA: config/
// 📄 ARCHIVO: database.js

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Error en pool de conexión:', err);
});

module.exports = pool;