import OrderModel from '../database/models/order.model';
import ProductModel from '../database/models/product.model';
import { ReturnOrders } from '../types/return';
import { ServiceResponse } from '../types/serviceResponse';

type Produts = { id:number, userId: number, productIds: { id:number }[] };

async function findAllOrder(): Promise<ServiceResponse<ReturnOrders[]>> {
  const orders = await OrderModel.findAll({
    include: [
      {
        model: ProductModel,
        as: 'productIds',
        
      },
    ],
  });
 
  const correctOrders = orders.map(({ dataValues }) => {
    const values = dataValues as Produts;
    return {
      id: values.id,
      userId: values.userId,
      productIds: values.productIds?.map((product) => product.id),
    };
  });

  return { status: 'SUCCESSFUL', data: correctOrders };
}

export default {
  findAllOrder,
};