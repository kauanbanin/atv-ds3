// authService.js

/**
 * Simula uma lista de usuários válidos em um "banco de dados".
 */
const usersDB = [
    { username: 'admin', passwordHash: 'a578a3c8e547b7b1b3b1c67e9b0b4b2c' }, // Senha real: 'senha123'
    { username: 'joao', passwordHash: 'f4b3c9a1e0b5d2f8e7c6a9d0b1e3f5g7' }, // Senha real: 'joao123'
  ];
  
  /**
   * Função mock para simular a busca de um usuário no DB.
   */
  function findUserByUsername(username) {
    return new Promise(resolve => {
      setTimeout(() => {
        const user = usersDB.find(u => u.username === username);
        resolve(user || null);
      }, 50);
    });
  }
  
  /**
   * Função mock para simular a verificação do hash da senha.
   */
  function verifyPassword(inputPassword, storedHash) {
    if (inputPassword === 'senha123' && storedHash === 'a578a3c8e547b7b1b3b1c67e9b0b4b2c') {
      return true;
    }
    if (inputPassword === 'joao123' && storedHash === 'f4b3c9a1e0b5d2f8e7c6a9d0b1e3f5g7') {
      return true;
    }
    return false;
  }
  
  /**
   * Tenta autenticar um usuário.
   */
  async function login(username, password) {
    if (!username || !password) {
      return { success: false, message: 'Nome de usuário e senha são obrigatórios.' };
    }
  
    const user = await findUserByUsername(username);
  
    if (!user) {
      return { success: false, message: 'Usuário não encontrado.' };
    }
  
    if (verifyPassword(password, user.passwordHash)) {
      return { success: true, message: 'Login realizado com sucesso!' };
    } else {
      return { success: false, message: 'Credenciais inválidas.' };
    }
  }
  
  module.exports = {
    login,
    findUserByUsername,
    verifyPassword
  };