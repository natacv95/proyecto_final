import { useEffect, useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from '../Header/Header';
import Main from '../Main/Main';
import Footer from '../Footer/Footer';
import SavedNews from '../SavedNews/SavedNews';
import PopupWithForm from '../PopupWithForm/PopupWithForm';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute';
import { CurrentUserContext } from '../../context/CurrentUserContext';
import { searchNews } from '../../utils/ThirdPartyApi';
import { API_ERROR_MESSAGE } from '../../utils/constants';
import {
  getStoredAuth,
  getStoredSavedArticles,
  getStoredSearch,
  storeAuth,
  storeSavedArticles,
  storeSearch,
} from '../../utils/storage';
import { deleteArticle, getMe, getSavedArticles, saveArticle, signin, signup } from '../../utils/backendApi';
import './App.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const storedSearch = getStoredSearch();
  const storedAuth = getStoredAuth();

  const [query, setQuery] = useState(storedSearch.query);
  const [cards, setCards] = useState(storedSearch.results);
  const [visibleCount, setVisibleCount] = useState(3);
  const [hasSearched, setHasSearched] = useState(storedSearch.searched);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(storedAuth.isLoggedIn));
  const [token, setToken] = useState(storedAuth.token || '');
  const [currentUser, setCurrentUser] = useState({
    name: storedAuth.name || 'Elise',
    email: storedAuth.email || 'example@test.com',
  });

  const [savedArticles, setSavedArticles] = useState(getStoredSavedArticles());

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ email: '', password: '', name: '' });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    storeSavedArticles(savedArticles);
  }, [savedArticles]);

  useEffect(() => {
    storeAuth({ isLoggedIn, token, ...currentUser });
  }, [isLoggedIn, token, currentUser]);

  useEffect(() => {
    if (!token) return;

    Promise.all([getMe(token), getSavedArticles(token)])
      .then(([user, articles]) => {
        setCurrentUser(user);
        setSavedArticles(articles);
      })
      .catch(() => {
        // fallback to local data if backend is not running
      });
  }, [token]);

  const closeAllPopups = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(false);
    setIsSuccessOpen(false);
    setFormError('');
  };

  const handleSearch = async (value) => {
    setIsLoading(true);
    setError('');
    setHasSearched(true);
    setVisibleCount(3);

    try {
      const results = await searchNews(value);
      setCards(results);
      storeSearch(value, results, true);
    } catch {
      setCards([]);
      setError(API_ERROR_MESSAGE);
      storeSearch(value, [], true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShowMore = () => setVisibleCount((count) => count + 3);

  const handleToggleSave = async (card, existingId) => {
    if (!isLoggedIn) return;

    if (existingId) {
      setSavedArticles((prev) => prev.filter((item) => item._id !== existingId && item.link !== card.link));
      if (token) {
        deleteArticle(token, existingId).catch(() => {});
      }
      return;
    }

    const payload = {
      keyword: query,
      title: card.title,
      text: card.text,
      date: card.date,
      source: card.source,
      link: card.link,
      image: card.image,
    };

    if (token) {
      try {
        const article = await saveArticle(token, payload);
        setSavedArticles((prev) => [article, ...prev]);
        return;
      } catch {
        // fallback to local mode
      }
    }

    setSavedArticles((prev) => [{ ...payload, _id: crypto.randomUUID() }, ...prev]);
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();

    if (!emailRegex.test(loginData.email) || loginData.password.length < 6) {
      setFormError('Correo o contrasena invalidos');
      return;
    }

    setFormError('');

    try {
      const response = await signin(loginData);
      setToken(response.token);
      setIsLoggedIn(true);
      const me = await getMe(response.token);
      setCurrentUser(me);
      closeAllPopups();
      return;
    } catch {
      // fallback mock login
    }

    setIsLoggedIn(true);
    setCurrentUser({ name: 'Elise', email: loginData.email });
    closeAllPopups();
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();

    if (!emailRegex.test(registerData.email)) {
      setFormError('Direccion de correo electronico no valida');
      return;
    }

    if (registerData.password.length < 6) {
      setFormError('La contrasena debe tener al menos 6 caracteres');
      return;
    }

    if (registerData.name.trim().length < 2) {
      setFormError('Nombre de usuario invalido');
      return;
    }

    setFormError('');

    try {
      await signup(registerData);
      setIsRegisterOpen(false);
      setIsSuccessOpen(true);
      return;
    } catch {
      setIsRegisterOpen(false);
      setIsSuccessOpen(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setToken('');
    setCurrentUser({ name: 'Elise', email: 'example@test.com' });
    setSavedArticles([]);
  };

  const isLoginValid = useMemo(
    () => emailRegex.test(loginData.email) && loginData.password.length >= 6,
    [loginData]
  );

  const isRegisterValid = useMemo(
    () =>
      emailRegex.test(registerData.email) && registerData.password.length >= 6 && registerData.name.trim().length >= 2,
    [registerData]
  );

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="app page">
        <Header
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onOpenLogin={() => setIsLoginOpen(true)}
          onLogout={handleLogout}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Main
                query={query}
                setQuery={setQuery}
                onSearch={handleSearch}
                cards={cards}
                savedArticles={savedArticles}
                onToggleSave={handleToggleSave}
                isLoading={isLoading}
                hasSearched={hasSearched}
                error={error}
                visibleCount={visibleCount}
                onShowMore={handleShowMore}
                isLoggedIn={isLoggedIn}
                onRequireLogin={() => setIsLoginOpen(true)}
              />
            }
          />
          <Route
            path="/saved-news"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <SavedNews
                  currentUser={currentUser}
                  savedArticles={savedArticles}
                  onToggleSave={handleToggleSave}
                />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />

        <PopupWithForm
          title="Iniciar sesion"
          isOpen={isLoginOpen}
          onClose={closeAllPopups}
          onSubmit={handleLoginSubmit}
          submitText="Iniciar sesion"
          isValid={isLoginValid}
          footer={
            <p className="popup__switch">
              o
              <button
                type="button"
                className="popup__switch-button"
                onClick={() => {
                  setIsLoginOpen(false);
                  setIsRegisterOpen(true);
                }}
              >
                inscribirse
              </button>
            </p>
          }
        >
          <label className="popup__label" htmlFor="login-email">
            Correo electronico
          </label>
          <input
            id="login-email"
            className="popup__input"
            type="email"
            placeholder="Introduce tu correo electronico"
            value={loginData.email}
            onChange={(e) => setLoginData((prev) => ({ ...prev, email: e.target.value }))}
          />
          <label className="popup__label" htmlFor="login-password">
            Contrasena
          </label>
          <input
            id="login-password"
            className="popup__input"
            type="password"
            placeholder="Introduce tu contrasena"
            value={loginData.password}
            onChange={(e) => setLoginData((prev) => ({ ...prev, password: e.target.value }))}
          />
          <p className="popup__error">{formError}</p>
        </PopupWithForm>

        <PopupWithForm
          title="Inscribirse"
          isOpen={isRegisterOpen}
          onClose={closeAllPopups}
          onSubmit={handleRegisterSubmit}
          submitText="Inscribirse"
          isValid={isRegisterValid}
          footer={
            <p className="popup__switch">
              o
              <button
                type="button"
                className="popup__switch-button"
                onClick={() => {
                  setIsRegisterOpen(false);
                  setIsLoginOpen(true);
                }}
              >
                iniciar sesion
              </button>
            </p>
          }
        >
          <label className="popup__label" htmlFor="register-email">
            Correo electronico
          </label>
          <input
            id="register-email"
            className="popup__input"
            type="email"
            placeholder="Introduce tu correo electronico"
            value={registerData.email}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, email: e.target.value }))}
          />
          <label className="popup__label" htmlFor="register-password">
            Contrasena
          </label>
          <input
            id="register-password"
            className="popup__input"
            type="password"
            placeholder="Introduce tu contrasena"
            value={registerData.password}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, password: e.target.value }))}
          />
          <label className="popup__label" htmlFor="register-name">
            Nombre de usuario
          </label>
          <input
            id="register-name"
            className="popup__input"
            type="text"
            placeholder="Introduce tu nombre de usuario"
            value={registerData.name}
            onChange={(e) => setRegisterData((prev) => ({ ...prev, name: e.target.value }))}
          />
          <p className="popup__error">{formError}</p>
        </PopupWithForm>

        {isSuccessOpen && (
          <div className="popup-success" onMouseDown={(e) => e.target.classList.contains('popup-success') && closeAllPopups()}>
            <div className="popup-success__card">
              <button className="popup-success__close" type="button" onClick={closeAllPopups}>
                ×
              </button>
              <h3 className="popup-success__title">El registro se ha completado con exito</h3>
              <button
                className="popup-success__link"
                type="button"
                onClick={() => {
                  setIsSuccessOpen(false);
                  setIsLoginOpen(true);
                }}
              >
                Iniciar sesion
              </button>
            </div>
          </div>
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}
