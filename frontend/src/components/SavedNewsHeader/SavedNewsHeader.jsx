import './SavedNewsHeader.css';

function summarizeKeywords(articles) {
  const groups = articles.reduce((acc, item) => {
    const key = item.keyword || 'Sin etiqueta';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const sorted = Object.keys(groups).sort((a, b) => groups[b] - groups[a]);
  if (sorted.length === 0) return 'sin palabras clave';
  if (sorted.length <= 2) return sorted.join(', ');
  return `${sorted[0]}, ${sorted[1]}, y ${sorted.length - 2} más`;
}

export default function SavedNewsHeader({ userName, articles }) {
  return (
    <section className="saved-news-header">
      <p className="saved-news-header__subtitle">Artículos guardados</p>
      <h1 className="saved-news-header__title">
        {userName}, tienes {articles.length} artículos guardados
      </h1>
      <p className="saved-news-header__keywords">
        Por palabras clave: <b>{summarizeKeywords(articles)}</b>
      </p>
    </section>
  );
}
