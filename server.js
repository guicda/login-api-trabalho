const app = require('./src/app');

const PORT = process.env.PORT || 3000;

// Verificação para não iniciar o servidor durante os testes
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

module.exports = app; // Exporta o app para uso nos testes