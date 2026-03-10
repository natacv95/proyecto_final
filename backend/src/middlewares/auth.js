import { verifyToken } from '../utils/jwt.js';

export default function auth(req, res, next) {
  const { authorization = '' } = req.headers;
  const token = authorization.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }

  try {
    const payload = verifyToken(token);
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Token inválido' });
  }
}
