const authService = require('../services/authService');

const authController = {
  login: (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Nome de usuário e senha são obrigatórios.' });
    }

    try {
      const result = authService.login(username, password);
      if (result.success) {
        return res.status(200).json({ message: result.message, token: result.token });
      } else {
        return res.status(401).json({ message: result.message });
      }
    } catch (error) {
      console.error('Erro inesperado no serviço de login:', error);
      return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
  },

  register: (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Nome de usuário e senha são obrigatórios.' });
    }

    try {
      const result = authService.register(username, password);
      if (result.success) {
        return res.status(201).json(result);
      } else {
        return res.status(409).json(result);
      }
    } catch (error) {
      console.error('Erro inesperado no serviço de registro:', error);
      return res.status(500).json({ message: 'Erro interno do servidor.' });
    }
  }
};

module.exports = authController;