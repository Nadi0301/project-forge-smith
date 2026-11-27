import chai, { expect } from 'chai';
import sinon from 'sinon';
import sinonChai from 'sinon-chai';
import { Request, Response } from 'express';
import chaiHttp from 'chai-http';

chai.use(sinonChai);
import app from  '../../../src/app';
import productMock from '../../mocks/product.mocks';
import ProductModel from '../../../src/database/models/product.model';

describe('ProductsController', function () {
  const req = {} as Request;
  const res = {} as Response;
chai.use(chaiHttp);

  beforeEach(function () {
    res.status = sinon.stub().returns(res);
    res.json = sinon.stub().returns(res);
    sinon.restore();
  });

  it('Ao receber todos os campos em body, cria o produto e o retorna corretamente', async function () {
    const httpRequestBody = productMock.inputProduct;
    const mockCreateReturn = ProductModel.build(productMock.createdProductResponse);
    sinon.stub(ProductModel, 'create').resolves(mockCreateReturn);
    const httpResponse = await chai.request(app).post('/products').send(httpRequestBody);
    expect(httpResponse.status).to.equal(201);
    expect(httpResponse.body).to.be.deep.equal(productMock.createdProductResponse);
  });

});

