// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Rota de teste
app.get('/', (req, res) => {
  res.send('API da Augebit funcionando');
});

// Rota para listar usuários
app.get('/usuarios', (req, res) => {
  const sql = 'SELECT * FROM usuarios';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ erro: err });
    res.json(results);
  });
});

// Rota para cadastrar novo usuário
app.post('/usuarios', (req, res) => {
  const { nome, nascimento, cpf, telefone, email, endereco, senha } = req.body;
  const sql = 'INSERT INTO usuarios (nome, nascimento, cpf, telefone, email, endereco, senha) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(sql, [nome, nascimento, cpf, telefone, email, endereco, senha], (err, result) => {
    if (err) return res.status(500).json({ erro: err });
    res.json({ id: result.insertId, mensagem: 'Usuário cadastrado com sucesso' });
  });
});

// Rota para login
app.post('/login', (req, res) => {
  const { email, senha } = req.body;
  const sql = 'SELECT * FROM usuarios WHERE email = ? AND senha = ?';
  db.query(sql, [email, senha], (err, results) => {
    if (err) return res.status(500).json({ erro: err });
    if (results.length > 0) {
      res.json({ sucesso: true, mensagem: 'Login realizado com sucesso!' });
    } else {
      res.status(401).json({ sucesso: false, mensagem: 'Email ou senha incorretos.' });
    }
  });
});

// Iniciar o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
