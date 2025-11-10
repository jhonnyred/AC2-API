const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const professorRoutes = require('./routes/professorRoutes');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rotas
app.use('/professores', professorRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({ 
    message: "API de Gerenciamento de Professores",
    endpoints: {
      "GET /professores": "Listar todos os professores",
      "GET /professores/:id": "Buscar professor por ID",
      "GET /professores/:id/turmas": "Listar turmas de um professor",
      "PUT /professores/:id": "Atualizar professor",
      "POST /professores/:id/turmas": "Adicionar turma",
      "GET /professores/departamento/:departamento": "Listar por departamento",
      "DELETE /professores/:id": "Remover professor"
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});