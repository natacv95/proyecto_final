import SavedNewsHeader from '../SavedNewsHeader/SavedNewsHeader';
import NewsCardList from '../NewsCardList/NewsCardList';
import './SavedNews.css';

export default function SavedNews({ currentUser, savedArticles, onToggleSave }) {
  return (
    <main className="saved-news">
      <SavedNewsHeader userName={currentUser.name} articles={savedArticles} />
      <section className="saved-news__list-wrap">
        <NewsCardList
          cards={savedArticles}
          savedArticles={savedArticles}
          onToggleSave={onToggleSave}
          isLoggedIn
          isSavedPage
        />
      </section>
    </main>
  );
}
