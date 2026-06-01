const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/petshop_route',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

pool.on('connect', () => {
  console.log('🐘 Conectado ao banco de dados PostgreSQL do Pet Shop!');
});

pool.on('error', (err) => {
  console.error('❌ Erro inesperado no cliente de banco do Pet Shop:', err);
});

module.exports = pool;
