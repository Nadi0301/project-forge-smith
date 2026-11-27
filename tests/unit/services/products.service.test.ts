import { expect } from 'chai';
import sinon from 'sinon';

import ProductMock from '../../mocks/product.mocks';
import ProductModel from '../../../src/database/models/product.model';
import ProductService from '../../../src/service/product.service';

describe('ProductsService', function () {
  beforeEach(function () { sinon.restore(); });

});
  it('Ao receber todoso os campos em body, cria o produto e o retorna corretamente para o service', async function () {
    const body = ProductMock.inputProduct;
    const mockCreateReturn = ProductModel.build(ProductMock.createdProductResponse);

    sinon.stub(ProductModel, 'create').resolves(mockCreateReturn);

    const serviceResponse = await ProductService.create(body);

    expect(serviceResponse.status).to.equal('SUCCESSFUL');
    expect(serviceResponse.data).to.deep.equal(ProductMock.createdProductResponse);
  });
