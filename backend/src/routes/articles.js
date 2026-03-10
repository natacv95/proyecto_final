import { Router } from 'express';
import auth from '../middlewares/auth.js';
import { addArticle, deleteArticleById, listArticles } from '../controllers/articles.js';

const router = Router();

router.use(auth);
router.get('/articles', listArticles);
router.post('/articles', addArticle);
router.delete('/articles/:id', deleteArticleById);

export default router;
