import JWT, { SignOptions, VerifyOptions } from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'secret';

type TokenPayload = {
  id: number,
  username: string,
};

function generateToken(payload: TokenPayload, options?: SignOptions): string {
  const token = JWT.sign(payload, secret, options);
  return token;
}

function verifyToken(token: string, options?: VerifyOptions): TokenPayload | null { 
  try {
    const data = JWT.verify(token, secret, options) as TokenPayload;
    return data;
  } catch (error) {
    return null;
  }
}

export default {
  generateToken,
  verifyToken,
};