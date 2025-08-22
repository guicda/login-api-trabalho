const express = require('express');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware para parsear JSON no corpo das requisições
app.use(express.json());

// Adiciona as rotas de autenticação
app.use('/api', authRoutes); // Todas as rotas definidas em authRoutes serão prefixadas com /api

module.exports = app;