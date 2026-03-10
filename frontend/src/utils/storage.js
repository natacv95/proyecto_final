const STORAGE_KEYS = {
  query: 'newsExplorer_query',
  results: 'newsExplorer_results',
  searched: 'newsExplorer_searched',
  saved: 'newsExplorer_saved_articles',
  auth: 'newsExplorer_auth',
};

export function getStoredSearch() {
  const query = localStorage.getItem(STORAGE_KEYS.query) || '';
  const results = JSON.parse(localStorage.getItem(STORAGE_KEYS.results) || '[]');
  const searched = localStorage.getItem(STORAGE_KEYS.searched) === 'true';
  return { query, results, searched };
}

export function storeSearch(query, results, searched = true) {
  localStorage.setItem(STORAGE_KEYS.query, query);
  localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(results));
  localStorage.setItem(STORAGE_KEYS.searched, String(searched));
}

export function getStoredSavedArticles() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.saved) || '[]');
}

export function storeSavedArticles(articles) {
  localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(articles));
}

export function getStoredAuth() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.auth) || '{"isLoggedIn":false,"name":"Elise"}');
}

export function storeAuth(auth) {
  localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(auth));
}
