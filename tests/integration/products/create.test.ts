import sinon from 'sinon';
import chai from 'chai';
import chaiHttp from 'chai-http';

import app from '../../../src/app';
import productMock from '../../mocks/product.mocks';
import ProductModel from '../../../src/database/models/product.model';

chai.use(chaiHttp);

const { expect } = chai;

describe('POST /products', function () { 
  beforeEach(function () { sinon.restore(); });
  beforeEach(function () {
    sinon.restore();
  });

  it('deve criar e retornar um novo produto quando todos os campos são fornecidos no corpo da solicitação', async function () {
    // Configuração do cenário de teste
    const requestBody = productMock.inputProduct;
    const createdProduct = productMock.createdProductResponse;
    const createStub = sinon.stub(ProductModel, 'create').resolves(ProductModel.build(createdProduct));

    // Efetua a solicitação HTTP
    const response = await chai.request(app)
      .post('/products')
      .send(requestBody);

    // Verificações de resultado
    expect(response.status).to.equal(201);
    expect(response.body).to.deep.equal(createdProduct);

    // Restaurar o stub após o teste
    createStub.restore();
  });
});