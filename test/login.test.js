const chai = require('chai');
const sinon = require('sinon');
const request = require('supertest');
const app = require('../src/app'); // Importa o app Express de src/app.js
const authService = require('../src/services/authService');
const { expect } = chai;

describe('POST /api/login', () => { // Atualiza a descrição para refletir o prefixo /api
  let authServiceLoginStub;

  beforeEach(() => {
    // Antes de cada teste, criamos um stub para o método login do authService
    // Isso garante que estamos testando APENAS o controller e não a lógica interna do service
    authServiceLoginStub = sinon.stub(authService, 'login');
  });it

  afterEach(() => {
    // Depois de cada teste, restauramos o método original para não afetar outros testes
    authServiceLoginStub.restore();
  });

  it('1. Deve retornar 200 e um token em caso de sucesso', async () => {
    const userCredentials = { username: 'test@example.com', password: 'password123' };
    const expectedToken = { token: 'fake-jwt-token', message: 'Login bem-sucedido!' };

    // Configuramos o stub para retornar um resultado de sucesso do serviço
    authServiceLoginStub.withArgs(userCredentials.username, userCredentials.password)
                        .returns({ success: true, message: 'Login bem-sucedido!', token: 'fake-jwt-token' });

    const res = await request(app)
      .post('/api/login') // Caminho da rota atualizado
      .send(userCredentials);

    // Verifica o status HTTP da resposta
    expect(res.status).to.equal(200);
    // Verifica se o corpo da resposta corresponde ao esperado
    expect(res.body).to.deep.equal(expectedToken);
    // Verifica se o stub do serviço foi chamado exatamente uma vez
    expect(authServiceLoginStub.calledOnce).to.be.true;
    // Verifica se o stub do serviço foi chamado com os argumentos corretos
    expect(authServiceLoginStub.calledWith(userCredentials.username, userCredentials.password)).to.be.true;
  });

  it('2. Deve retornar 401 para credenciais inválidas', async () => {
    const userCredentials = { username: 'wrong@example.com', password: 'wrongpassword' };

    // Configuramos o stub para retornar um resultado de falha de autenticação do serviço
    authServiceLoginStub.withArgs(userCredentials.username, userCredentials.password)
                        .returns({ success: false, message: 'Credenciais inválidas.' });

    const res = await request(app)
      .post('/api/login') // Caminho da rota atualizado
      .send(userCredentials);

    // Verifica o status HTTP da resposta
    expect(res.status).to.equal(401);
    // Verifica se o corpo da resposta contém a mensagem de erro esperada
    expect(res.body).to.deep.equal({ message: 'Credenciais inválidas.' });
    // Verifica se o stub do serviço foi chamado exatamente uma vez
    expect(authServiceLoginStub.calledOnce).to.be.true;
    // Verifica se o stub do serviço foi chamado com os argumentos corretos
    expect(authServiceLoginStub.calledWith(userCredentials.username, userCredentials.password)).to.be.true;
  });

  it('3. Deve retornar 400 se o username não for fornecido', async () => {
    const userCredentials = { password: 'password123' };

    const res = await request(app)
      .post('/api/login') // Caminho da rota atualizado
      .send(userCredentials);

    // Verifica o status HTTP da resposta
    expect(res.status).to.equal(400);
    // Verifica se o corpo da resposta contém a mensagem de erro esperada
    expect(res.body).to.deep.equal({ message: 'Nome de usuário e senha são obrigatórios.' });
    // Verifica se o stub do serviço NÃO foi chamado, pois a validação acontece antes
    expect(authServiceLoginStub.notCalled).to.be.true;
  });

  it('4. Deve retornar 400 se a senha não for fornecida', async () => {
    const userCredentials = { username: 'test@example.com' };

    const res = await request(app)
      .post('/api/login') // Caminho da rota atualizado
      .send(userCredentials);

    // Verifica o status HTTP da resposta
    expect(res.status).to.equal(400);
    // Verifica se o corpo da resposta contém a mensagem de erro esperada
    expect(res.body).to.deep.equal({ message: 'Nome de usuário e senha são obrigatórios.' });
    // Verifica se o stub do serviço NÃO foi chamado
    expect(authServiceLoginStub.notCalled).to.be.true;
  });

  it('5. Deve retornar 500 para erros inesperados do serviço de login', async () => {
    const userCredentials = { username: 'test@example.com', password: 'password123' };
    const error = new Error('Something went wrong in service');

    // Configuramos o stub para lançar um erro, simulando um problema no serviço
    authServiceLoginStub.withArgs(userCredentials.username, userCredentials.password).throws(error);

    const res = await request(app)
      .post('/api/login') // Caminho da rota atualizado
      .send(userCredentials);

    // Verifica o status HTTP da resposta
    expect(res.status).to.equal(500);
    // Verifica se o corpo da resposta contém a mensagem de erro esperada para erros internos
    expect(res.body).to.deep.equal({ message: 'Erro interno do servidor.' });
    // Verifica se o stub do serviço foi chamado
    expect(authServiceLoginStub.calledOnce).to.be.true;
    // Verifica se o stub do serviço foi chamado com os argumentos corretos
    expect(authServiceLoginStub.calledWith(userCredentials.username, userCredentials.password)).to.be.true;
  });
});

describe('POST /api/register', () => { // Novo bloco de testes para o endpoint de registro
    let authServiceRegisterStub;

    beforeEach(() => {
        authServiceRegisterStub = sinon.stub(authService, 'register');
    });

    afterEach(() => {
        authServiceRegisterStub.restore();
    });

    it('6. Deve retornar 201 e mensagem de sucesso no registro de um novo usuário', async () => {
        const userCredentials = { username: 'newuser', password: 'newpassword123' };
        const expectedResponse = { success: true, message: 'Registro bem-sucedido!', user: { id: 2, username: 'newuser' } };

        authServiceRegisterStub.withArgs(userCredentials.username, userCredentials.password)
                            .returns(expectedResponse);

        const res = await request(app)
            .post('/api/register') // Caminho da rota atualizado
            .send(userCredentials);

        expect(res.status).to.equal(201);
        expect(res.body).to.deep.equal(expectedResponse);
        expect(authServiceRegisterStub.calledOnce).to.be.true;
        expect(authServiceRegisterStub.calledWith(userCredentials.username, userCredentials.password)).to.be.true;
    });

    it('7. Deve retornar 409 quando tenta registrar um usuário já existente', async () => {
        const userCredentials = { username: 'existinguser', password: 'password123' };
        const expectedResponse = { success: false, message: 'Usuário já existe.' };

        authServiceRegisterStub.withArgs(userCredentials.username, userCredentials.password)
                            .returns(expectedResponse);

        const res = await request(app)
            .post('/api/register') // Caminho da rota atualizado
            .send(userCredentials);

        expect(res.status).to.equal(409);
        expect(res.body).to.deep.equal(expectedResponse);
        expect(authServiceRegisterStub.calledOnce).to.be.true;
        expect(authServiceRegisterStub.calledWith(userCredentials.username, userCredentials.password)).to.be.true;
    });

    it('8. Deve retornar 400 se o username não for fornecido no registro', async () => {
        const userCredentials = { password: 'password123' };

        const res = await request(app)
            .post('/api/register')
            .send(userCredentials);

        expect(res.status).to.equal(400);
        expect(res.body).to.deep.equal({ message: 'Nome de usuário e senha são obrigatórios.' });
        expect(authServiceRegisterStub.notCalled).to.be.true;
    });

    it('9. Deve retornar 400 se a senha não for fornecida no registro', async () => {
        const userCredentials = { username: 'newuser' };

        const res = await request(app)
            .post('/api/register')
            .send(userCredentials);

        expect(res.status).to.equal(400);
        expect(res.body).to.deep.equal({ message: 'Nome de usuário e senha são obrigatórios.' });
        expect(authServiceRegisterStub.notCalled).to.be.true;
    });

    it('10. Deve retornar 500 para erros inesperados do serviço de registro', async () => {
        const userCredentials = { username: 'newuser', password: 'newpassword' };
        const error = new Error('Something went wrong in service during registration');

        authServiceRegisterStub.withArgs(userCredentials.username, userCredentials.password).throws(error);

        const res = await request(app)
            .post('/api/register')
            .send(userCredentials);

        expect(res.status).to.equal(500);
        expect(res.body).to.deep.equal({ message: 'Erro interno do servidor.' });
        expect(authServiceRegisterStub.calledOnce).to.be.true;
        expect(authServiceRegisterStub.calledWith(userCredentials.username, userCredentials.password)).to.be.true;
    });
});