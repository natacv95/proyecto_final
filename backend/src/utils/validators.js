export function validateSignup(body) {
  const { email, password, name } = body;
  if (!email || !password || !name) return 'Faltan campos requeridos';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Email inválido';
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
  if (name.trim().length < 2) return 'Nombre inválido';
  return null;
}

export function validateSignin(body) {
  const { email, password } = body;
  if (!email || !password) return 'Faltan credenciales';
  return null;
}

export function validateArticle(body) {
  const required = ['keyword', 'title', 'text', 'date', 'source', 'link', 'image'];
  const hasAll = required.every((field) => Boolean(body[field]));
  if (!hasAll) return 'Datos de artículo incompletos';
  return null;
}
