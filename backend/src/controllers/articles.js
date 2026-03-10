import { randomUUID } from 'crypto';
import { createArticle, getArticleById, getUserArticles, removeArticleById } from '../utils/db.js';
import { validateArticle } from '../utils/validators.js';

export function listArticles(req, res) {
  return res.json(getUserArticles(req.user._id));
}

export function addArticle(req, res) {
  const validationError = validateArticle(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const article = createArticle({
    _id: randomUUID(),
    ownerId: req.user._id,
    ...req.body,
    createdAt: new Date().toISOString(),
  });

  return res.status(201).json(article);
}

export function deleteArticleById(req, res) {
  const article = getArticleById(req.params.id);

  if (!article) {
    return res.status(404).json({ message: 'Artículo no encontrado' });
  }

  if (article.ownerId !== req.user._id) {
    return res.status(403).json({ message: 'No autorizado para eliminar este artículo' });
  }

  removeArticleById(req.params.id);
  return res.json({ message: 'Artículo eliminado', article });
}