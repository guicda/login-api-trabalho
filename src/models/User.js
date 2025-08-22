
const users = []; // Simula um "banco de dados" em memória para o trabalho

class User {
  constructor(username, password) {
    this.id = users.length + 1;
    this.username = username;
    this.password = password; // Em um cenário real, a senha seria hashada e não armazenada aqui diretamente
  }

  static findByUsername(username) {
    return users.find(user => user.username === username);
  }

  static create(username, password) {
    const newUser = new User(username, password);
    users.push(newUser);
    return newUser;
  }
}

module.exports = User;
