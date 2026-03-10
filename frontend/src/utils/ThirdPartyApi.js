import { DEMO_ARTICLES } from './constants';

const baseUrl = import.meta.env.VITE_NEWS_API_BASE || 'https://nomoreparties.co/news/v2';
const apiKey = import.meta.env.VITE_NEWS_API_KEY;

const toISODate = (date) => date.toISOString().split('T')[0];

export async function searchNews(keyword) {
  if (!apiKey || apiKey === 'tu_api_key') {
    return DEMO_ARTICLES.filter((item) =>
      `${item.title} ${item.description}`.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - 7);

  const params = new URLSearchParams({
    q: keyword,
    from: toISODate(from),
    to: toISODate(to),
    pageSize: '100',
    apiKey,
  });

  const response = await fetch(`${baseUrl}/everything?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`News API error: ${response.status}`);
  }

  const data = await response.json();
  return data.articles || [];
}
