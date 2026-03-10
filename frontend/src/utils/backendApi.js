const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

function checkResponse(response) {
  if (!response.ok) {
    return response.json().catch(() => ({})).then((err) => {
      throw new Error(err.message || 'Server error');
    });
  }
  return response.json();
}

export function signup(payload) {
  return fetch(`${BASE_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then(checkResponse);
}

export function signin(payload) {
  return fetch(`${BASE_URL}/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).then(checkResponse);
}

export function getMe(token) {
  return fetch(`${BASE_URL}/users/me`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(checkResponse);
}

export function getSavedArticles(token) {
  return fetch(`${BASE_URL}/articles`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then(checkResponse);
}

export function saveArticle(token, article) {
  return fetch(`${BASE_URL}/articles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(article),
  }).then(checkResponse);
}

export function deleteArticle(token, id) {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  }).then(checkResponse);
}
