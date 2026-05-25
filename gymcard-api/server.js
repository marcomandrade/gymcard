const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Configuração do CORS totalmente liberada para evitar bloqueios de rede do navegador
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// ── CONFIGURAÇÃO DA CONEXÃO COM O MYSQL ──
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345678', // Sua senha do MySQL mantida aqui
  database: 'gymcard'
});

// Testar a conexão com o banco de dados
db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar ao MySQL:', err);
    return;
  }
  console.log('✓ Conectado com sucesso ao banco de dados MySQL (gymcard)!');
});

// ── ROTAS DA API ──

// 1. Rota de Login Corrigida (usando 'res' corretamente para responder ao navegador)
app.post('/api/login', (req, res) => {
  const { email, senha } = req.body;
  const query = 'SELECT id, nome, email, matricula, validade_cartao, perfil, status FROM usuarios WHERE email = ? AND senha = ?';
  
  db.query(query, [email, senha], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length > 0) {
      res.json({ success: true, user: results[0] });
    } else {
      res.status(401).json({ success: false, message: 'E-mail ou senha incorretos.' });
    }
  });
});

// 2. Rota para Listar todos os alunos (Painel Admin)
app.get('/api/alunos', (req, res) => {
  const query = "SELECT id, nome, matricula, validade_cartao, status FROM usuarios WHERE perfil = 'aluno'";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 3. Rota para ver o resumo diário (Painel Admin)
app.get('/api/stats', (req, res) => {
  const queryTotal = "SELECT COUNT(*) as total FROM usuarios WHERE perfil = 'aluno' AND status = 'ATIVO'";
  const queryAcessos = "SELECT COUNT(*) as total FROM historico_acessos WHERE DATE(data_hora) = CURRENT_DATE()";
  
  db.query(queryTotal, (err, totalResults) => {
    if (err) return res.status(500).json({ error: err.message });
    
    db.query(queryAcessos, (err, acessosResults) => {
      if (err) return res.status(500).json({ error: err.message });
      
      res.json({
        alunosAtivos: totalResults[0].total,
        entradasHoje: acessosResults[0].total
      });
    });
  });
});

// Configura o servidor para rodar na porta 3000 em modo universal
app.listen(3000, '0.0.0.0', () => {
  console.log('✓ Servidor Back-end rodando em http://127.0.0.1:3000');
});