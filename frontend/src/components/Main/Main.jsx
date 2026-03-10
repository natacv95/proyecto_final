import SearchForm from '../SearchForm/SearchForm';
import NewsCardList from '../NewsCardList/NewsCardList';
import Preloader from '../Preloader/Preloader';
import NotFound from '../NotFound/NotFound';
import About from '../About/About';
import { HERO_IMAGE } from '../../utils/constants';
import './Main.css';

export default function Main({
  query,
  setQuery,
  onSearch,
  cards,
  savedArticles,
  onToggleSave,
  isLoading,
  hasSearched,
  error,
  visibleCount,
  onShowMore,
  isLoggedIn,
  onRequireLogin,
}) {
  return (
    <main className="main">
      <section className="main__hero" style={{ backgroundImage: `url(${HERO_IMAGE})` }}>
        <div className="main__overlay">
          <div className="main__hero-content">
            <h1 className="main__title">¿Qué está pasando en el mundo?</h1>
            <p className="main__subtitle">
              Encuentra las últimas noticias sobre cualquier tema y guárdalas en tu cuenta personal.
            </p>
            <SearchForm query={query} setQuery={setQuery} onSubmit={onSearch} />
          </div>
        </div>
      </section>

      {hasSearched && (
        <section className="main__results">
          <h2 className="main__results-title">Resultados de la búsqueda</h2>

          {!isLoggedIn && (
            <div className="not-found">
              <h3 className="not-found__title">Inicia sesion para ver resultados</h3>
              <p className="not-found__text">
                Puedes escribir tu tema, pero para visualizar el contenido debes autenticarte.
              </p>
              <button className="main__more" type="button" onClick={onRequireLogin}>
                Iniciar sesion
              </button>
            </div>
          )}

          {isLoggedIn && isLoading && <Preloader />}
          {isLoggedIn && !isLoading && error && <NotFound type="error" message={error} />}
          {isLoggedIn && !isLoading && !error && cards.length === 0 && <NotFound type="empty" />}

          {isLoggedIn && !isLoading && !error && cards.length > 0 && (
            <>
              <NewsCardList
                cards={cards.slice(0, visibleCount)}
                savedArticles={savedArticles}
                onToggleSave={onToggleSave}
                isLoggedIn={isLoggedIn}
                isSavedPage={false}
              />
              {visibleCount < cards.length && (
                <button className="main__more" type="button" onClick={onShowMore}>
                  Ver más
                </button>
              )}
            </>
          )}
        </section>
      )}

      <About />
    </main>
  );
}
