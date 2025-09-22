const { Sequelize } = require('sequelize');
const path = require('path');

const db = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  pool: {
    max: 5,      // Número máximo de conexões no pool
    min: 0,      // Número mínimo de conexões
    acquire: 30000,  // Tempo máximo de espera (em milissegundos) para adquirir uma conexão
    idle: 10000,     // Tempo máximo de inatividade de uma conexão antes de ser liberada
  },
  dialectOptions: {
    busyTimeout: 30000,
  },
  logging: false, 
});

module.exports = db;