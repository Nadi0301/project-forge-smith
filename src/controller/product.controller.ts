import { Request, Response } from 'express';
import productService from '../service/product.service';

async function create(req: Request, res: Response): Promise<void> {
  const { name, price, orderId } = req.body;
  const product = await productService.create({ name, price, orderId });

  res.status(201).json(product.data);
}

async function listAll(req: Request, res: Response): Promise<void> {
  try {
    const products = await productService.listAll();
    res.status(200).json(products.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar os produtos' });
  }
}

export default {
  create,
  listAll,
};