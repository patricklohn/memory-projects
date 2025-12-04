import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();

// Configurar CORS
app.use(cors());

app.get('/api/contemplados', async (req, res) => {
  try {
    const response = await fetch('https://fragaebitelloconsorcios.com.br/api/json/contemplados');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Erro na requisição:', error);
    res.status(500).json({ error: 'Erro na requisição' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
