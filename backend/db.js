// db.js
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',       // ou IP do seu servidor MySQL
  user: 'root',            // usuário do MySQL
  password: '',            // senha (se tiver)
  database: 'augebitweb'   // nome do seu banco
});

db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao banco de dados:', err);
  } else {
    console.log('Conectado ao banco de dados MySQL');
  }
});

module.exports = db;
