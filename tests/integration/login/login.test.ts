import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';

import app from '../../../src/app';
import UserModel from '../../../src/database/models/user.model';
import loginMock from '../../mocks/login.mocks';

chai.use(chaiHttp);

describe('POST /login', function () {
  before(function () {
    // Inicialize qualquer configuração necessária antes dos testes
  });

  beforeEach(function () {
    sinon.restore();
  });

  it('deve retornar erro com mensagem quando não recebe um email ou senha', async function () {
    const httpRequestBody = loginMock.noEmailLoginBody;
    const httpResponse = await chai.request(app).post('/login').send(httpRequestBody);

    expect(httpResponse.status).to.equal(400);
    expect(httpResponse.body).to.deep.equal({ message: '"username" and "password" are required' });
  });

  it('deve retornar erro de autenticação quando o email não existe', async function () {
    const httpRequestBody = loginMock.notExistingUserBody;
    sinon.stub(UserModel, 'findOne').resolves(null);

    const httpResponse = await chai.request(app).post('/login').send(httpRequestBody);

    expect(httpResponse.status).to.equal(401);
    expect(httpResponse.body).to.deep.equal({ message: 'Username or password invalid' });
  });

  it('deve retornar erro de autenticação quando recebe um email existente e uma senha errada', async function () {
    const httpRequestBody = loginMock.existingUserWithWrongPasswordBody;
    const mockFindOneReturn = UserModel.build(loginMock.existingUser);
    sinon.stub(UserModel, 'findOne').resolves(mockFindOneReturn);

    const httpResponse = await chai.request(app).post('/login').send(httpRequestBody);

    expect(httpResponse.status).to.equal(401);
    expect(httpResponse.body).to.deep.equal({ message: 'Username or password invalid' });
  });

  it('deve retornar um token de login quando recebe um email e uma senha válida', async function () {
    const httpRequestBody = loginMock.validLoginBody;
    const mockFindOneReturn = UserModel.build(loginMock.existingUser);
    sinon.stub(UserModel, 'findOne').resolves(mockFindOneReturn);

    const httpResponse = await chai.request(app).post('/login').send(httpRequestBody);

    expect(httpResponse.status).to.equal(200);
    expect(httpResponse.body).to.have.property('token');
  });

  after(function () {
    // Limpe qualquer configuração após os testes
  });
});

