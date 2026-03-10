import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { createUser, getUserByEmail, getUserById } from '../utils/db.js';
import { createToken } from '../utils/jwt.js';
import { validateSignin, validateSignup } from '../utils/validators.js';

export async function signup(req, res) {
  const validationError = validateSignup(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { email, password, name } = req.body;

  if (getUserByEmail(email)) {
    return res.status(409).json({ message: 'Este correo electrónico no está disponible' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = createUser({
    _id: randomUUID(),
    email,
    name,
    passwordHash,
    createdAt: new Date().toISOString(),
  });

  return res.status(201).json({ _id: user._id, email: user.email, name: user.name });
}

export async function signin(req, res) {
  const validationError = validateSignin(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { email, password } = req.body;
  const user = getUserByEmail(email);

  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const token = createToken({ _id: user._id });
  return res.json({ token });
}

export function getCurrentUser(req, res) {
  const user = getUserById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: 'Usuario no encontrado' });
  }

  return res.json({ _id: user._id, email: user.email, name: user.name });
}
