const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const professorRoutes = require('./routes/professorRoutes');

app.use('/professores', professorRoutes);

app.listen(port, () => {
  console.log(`API de professores rodando em http://localhost:${port}`);
});