const express = require('express');
const app = express();
const PORT = 3001;

app.get('/', (req, res) => res.send('API de Usuários rodando!'));

app.listen(PORT, () => {
    console.log(`[Projeto 1 - Servidor de Usuários] rodando na porta ${PORT}`);
});