// authService.test.js

const { login, findUserByUsername, verifyPassword } = require('./authService');

describe('Testes do Serviço de Autenticação', () => {
  
  // Teste 1: Caso de Sucesso
  test('Deve autenticar com sucesso o usuário admin com senha correta', async () => {
    const result = await login('admin', 'senha123');
    
    expect(result.success).toBe(true);
    expect(result.message).toBe('Login realizado com sucesso!');
  });

  // Teste 2: Falha - Credenciais Inválidas (Senha Errada)
  test('Deve falhar ao tentar login com usuário joao e senha incorreta', async () => {
    const result = await login('joao', 'senhaErrada');
    
    expect(result.success).toBe(false);
    expect(result.message).toBe('Credenciais inválidas.');
  });

  // Teste 3: Falha - Usuário Não Encontrado
  test('Deve falhar ao tentar login com usuário inexistente', async () => {
    const result = await login('alice', 'qualquerSenha');
    
    expect(result.success).toBe(false);
    expect(result.message).toBe('Usuário não encontrado.');
  });

  // Teste 4: Falha - Validação de Input (Nome de Usuário Vazio)
  test('Deve falhar ao tentar login com nome de usuário vazio', async () => {
    const result = await login('', 'senha123');
    
    expect(result.success).toBe(false);
    expect(result.message).toBe('Nome de usuário e senha são obrigatórios.');
  });

  // Teste 5: Falha - Validação de Input (Senha Vazia)
  test('Deve falhar ao tentar login com senha vazia', async () => {
    const result = await login('admin', '');
    
    expect(result.success).toBe(false);
    expect(result.message).toBe('Nome de usuário e senha são obrigatórios.');
  });

  // Teste Adicional: Ambos os campos vazios
  test('Deve falhar ao tentar login com ambos os campos vazios', async () => {
    const result = await login('', '');
    
    expect(result.success).toBe(false);
    expect(result.message).toBe('Nome de usuário e senha são obrigatórios.');
  });

  // Teste Adicional: Verificar tempo de execução (função assíncrona)
  test('Deve completar a autenticação em tempo razoável', async () => {
    const startTime = Date.now();
    await login('admin', 'senha123');
    const endTime = Date.now();
    
    // Deve completar em menos de 200ms (o delay simulado é 50ms)
    expect(endTime - startTime).toBeLessThan(200);
  });
});

describe('Testes das Funções Auxiliares', () => {
  
  // Testes para findUserByUsername
  test('findUserByUsername deve encontrar usuário admin', async () => {
    const user = await findUserByUsername('admin');
    
    expect(user).not.toBeNull();
    expect(user.username).toBe('admin');
    expect(user.passwordHash).toBe('a578a3c8e547b7b1b3b1c67e9b0b4b2c');
  });

  test('findUserByUsername deve retornar null para usuário inexistente', async () => {
    const user = await findUserByUsername('usuarioInexistente');
    
    expect(user).toBeNull();
  });

  // Testes para verifyPassword
  test('verifyPassword deve validar senha correta para admin', () => {
    const isValid = verifyPassword('senha123', 'a578a3c8e547b7b1b3b1c67e9b0b4b2c');
    
    expect(isValid).toBe(true);
  });

  test('verifyPassword deve validar senha correta para joao', () => {
    const isValid = verifyPassword('joao123', 'f4b3c9a1e0b5d2f8e7c6a9d0b1e3f5g7');
    
    expect(isValid).toBe(true);
  });

  test('verifyPassword deve rejeitar senha incorreta', () => {
    const isValid = verifyPassword('senhaErrada', 'a578a3c8e547b7b1b3b1c67e9b0b4b2c');
    
    expect(isValid).toBe(false);
  });
});