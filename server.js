const express = require('express');
const cors = require('cors');
const aventurasDndAPI = require('./missoes.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Habilita CORS e leitura de JSON no corpo da requisição
app.use(cors());
app.use(express.json());

// Rota de Boas-Vindas / Diagnóstico
app.get('/', (req, res) => {
  res.json({ 
    status: "online", 
    mensagem: "API de Aventuras D&D 5e funcionando com sucesso!" 
  });
});

// Endpoint 1: Retorna tudo (Quadro + Missões) de um nível específico
app.get('/api/aventuras/:nivel', (req, res) => {
  const nivel = req.params.nivel;
  if (aventurasDndAPI[nivel]) {
    return res.json(aventurasDndAPI[nivel]);
  }
  return res.status(404).json({ erro: `Nível ${nivel} não encontrado no banco de dados.` });
});

// Endpoint 2: Retorna apenas o Quadro de Avisos de um nível
app.get('/api/aventuras/:nivel/quadro', (req, res) => {
  const nivel = req.params.nivel;
  if (aventurasDndAPI[nivel]) {
    return res.json(aventurasDndAPI[nivel].quadro_de_avisos);
  }
  return res.status(404).json({ erro: `Quadro de avisos do nível ${nivel} não encontrado.` });
});

// Inicialização do Servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando redondinho na porta ${PORT}`);
});