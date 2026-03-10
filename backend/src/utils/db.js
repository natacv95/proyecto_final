import fs from 'fs';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'data', 'db.json');

function readDb() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ users: [], articles: [] }, null, 2));
  }

  const raw = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export function getUsers() {
  return readDb().users;
}

export function getArticles() {
  return readDb().articles;
}

export function createUser(user) {
  const db = readDb();
  db.users.push(user);
  writeDb(db);
  return user;
}

export function createArticle(article) {
  const db = readDb();
  db.articles.push(article);
  writeDb(db);
  return article;
}

export function removeArticleById(id) {
  const db = readDb();
  const index = db.articles.findIndex((article) => article._id === id);
  if (index === -1) return null;

  const [removed] = db.articles.splice(index, 1);
  writeDb(db);
  return removed;
}

export function getArticleById(id) {
  return getArticles().find((article) => article._id === id);
}

export function getUserById(id) {
  return getUsers().find((user) => user._id === id);
}

export function getUserByEmail(email) {
  return getUsers().find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function getUserArticles(ownerId) {
  return getArticles().filter((article) => article.ownerId === ownerId);
}

