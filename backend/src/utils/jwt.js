import jwt from 'jsonwebtoken';

const { JWT_SECRET = 'dev-secret-change-me' } = process.env;

export function createToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}
