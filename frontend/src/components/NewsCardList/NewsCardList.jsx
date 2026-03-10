import NewsCard from '../NewsCard/NewsCard';
import './NewsCardList.css';

export default function NewsCardList({ cards, savedArticles, onToggleSave, isLoggedIn, isSavedPage }) {
  return (
    <section className="news-card-list">
      {cards.map((card) => (
        <NewsCard
          key={card.url || card._id}
          card={card}
          savedArticles={savedArticles}
          onToggleSave={onToggleSave}
          isLoggedIn={isLoggedIn}
          isSavedPage={isSavedPage}
        />
      ))}
    </section>
  );
}
