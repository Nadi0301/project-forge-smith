import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import sinon, { SinonStub } from 'sinon'; 
import app from '../../../src/app';
import ProductModel from '../../../src/database/models/product.model';
import ProductMock from '../../mocks/product.mocks';


chai.use(chaiHttp);

describe('GET /products', function () { 
  let mockFindAllStub: SinonStub; 
  beforeEach(function () {
    mockFindAllStub = sinon.stub(ProductModel, 'findAll');
  });

  afterEach(function () {
    mockFindAllStub.restore();
  });

  it('deve retornar todos os produtos corretamente', async function () {
    // Configuração do cenário de teste
    const mockProductData = ProductMock.allProducts;
    mockFindAllStub.resolves(mockProductData);

    // Chamada da rota GET
    const httpResponse = await chai.request(app).get('/products');

    // Verificações de resultado
    expect(httpResponse.status).to.equal(200);
    expect(httpResponse.body).to.deep.equal(mockProductData);
  });
});

