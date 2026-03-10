import { formatNewsDate } from '../../utils/date';
import './NewsCard.css';

const normalizeCard = (card) => ({
  keyword: card.keyword,
  title: card.title,
  text: card.description || card.text,
  date: card.publishedAt || card.date,
  source: card.source?.name || card.source,
  link: card.url || card.link,
  image: card.urlToImage || card.image,
});

export default function NewsCard({ card, savedArticles, onToggleSave, isLoggedIn, isSavedPage }) {
  const normalized = normalizeCard(card);
  const existing = savedArticles.find((item) => item.link === normalized.link);
  const isSaved = Boolean(existing);

  return (
    <article className="news-card">
      {isSavedPage && normalized.keyword && <span className="news-card__keyword">{normalized.keyword}</span>}
      {!isLoggedIn && !isSavedPage && <span className="news-card__tooltip">Inicia sesion para guardar articulos</span>}
      {isSavedPage && <span className="news-card__tooltip">Quitar de guardados</span>}

      <button
        type="button"
        className={`news-card__button ${isSaved ? 'news-card__button_active' : ''}`}
        onClick={() => onToggleSave(normalized, existing?._id)}
      >
        {isSavedPage ? 'Del' : isSaved ? 'OK' : 'Save'}
      </button>

      <img className="news-card__image" src={normalized.image} alt={normalized.title} />
      <div className="news-card__body">
        <p className="news-card__date">{formatNewsDate(normalized.date)}</p>
        <h3 className="news-card__title">{normalized.title}</h3>
        <p className="news-card__description">{normalized.text}</p>
        <p className="news-card__source">{normalized.source}</p>
      </div>
    </article>
  );
}