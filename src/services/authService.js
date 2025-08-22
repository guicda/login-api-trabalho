const User = require('../models/User'); // Caminho atualizado para User.js

const authService = {
  login: (username, password) => {
    const user = User.findByUsername(username);
    if (!user) {
      // Em vez de lançar um erro, retornamos um objeto com sucesso: false
      return { success: false, message: 'Credenciais inválidas.' };
    }
    // Em um cenário real, você compararia a senha hashada aqui
    if (user.password !== password) {
      return { success: false, message: 'Credenciais inválidas.' };
    }
    return { success: true, message: 'Login bem-sucedido!', token: 'fake-jwt-token', user: { id: user.id, username: user.username } };
  },

  register: (username, password) => {
    if (User.findByUsername(username)) {
      return { success: false, message: 'Usuário já existe.' };
    }
    const newUser = User.create(username, password);
    return { success: true, message: 'Registro bem-sucedido!', user: { id: newUser.id, username: newUser.username } };
  }
};

module.exports = authService;