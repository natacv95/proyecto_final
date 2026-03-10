import { Link, useLocation } from 'react-router-dom';
import Navigation from '../Navigation/Navigation';
import MobileMenu from '../MobileMenu/MobileMenu';
import './Header.css';

export default function Header({
  isLoggedIn,
  currentUser,
  onOpenLogin,
  onLogout,
  isMenuOpen,
  setIsMenuOpen,
}) {
  const { pathname } = useLocation();
  const isSavedPage = pathname === '/saved-news';
  const theme = isSavedPage ? 'light' : 'dark';

  return (
    <header className={`header header_theme_${theme}`}>
      <div className="header__inner">
        <Link className={`header__brand header__brand_theme_${theme}`} to="/">
          NewsExplorer
        </Link>

        <button
          type="button"
          className="header__menu-btn"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Abrir menu"
        >
          ☰
        </button>

        <Navigation
          theme={theme}
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onOpenLogin={onOpenLogin}
          onLogout={onLogout}
        />
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        theme={theme}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onOpenLogin={onOpenLogin}
        onLogout={onLogout}
      />
    </header>
  );
}