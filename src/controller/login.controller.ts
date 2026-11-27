import { Request, Response } from 'express';

import loginService from '../service/login.service';
import mapStatusHTTP from '../utils/mapaStatusHTTP';

async function login(req: Request, res: Response): Promise<void> {
  try {
    const serviceResponse = await loginService.verifyLogin(req.body);

    if (serviceResponse.status === 'SUCCESSFUL') {
      res.status(200).json(serviceResponse.data);
    } else {
      const statusCode = mapStatusHTTP(serviceResponse.status);
      res.status(statusCode).json(serviceResponse.data);
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
}

export default {
  login,
};