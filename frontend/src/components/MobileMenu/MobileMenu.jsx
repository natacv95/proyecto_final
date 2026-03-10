import { Link } from 'react-router-dom';
import './MobileMenu.css';

export default function MobileMenu({
  isOpen,
  onClose,
  theme,
  isLoggedIn,
  currentUser,
  onOpenLogin,
  onLogout,
}) {
  if (!isOpen) return null;

  const handleOverlay = (event) => {
    if (event.target.classList.contains('mobile-menu')) {
      onClose();
    }
  };

  return (
    <div className={`mobile-menu mobile-menu_theme_${theme}`} onMouseDown={handleOverlay}>
      <div className="mobile-menu__panel">
        <div className="mobile-menu__header">
          <Link className="mobile-menu__brand" to="/" onClick={onClose}>
            NewsExplorer
          </Link>
          <button type="button" className="mobile-menu__close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="mobile-menu__content">
          <Link className="mobile-menu__link" to="/" onClick={onClose}>
            Inicio
          </Link>

          {isLoggedIn && (
            <Link className="mobile-menu__link" to="/saved-news" onClick={onClose}>
              Articulos guardados
            </Link>
          )}

          {isLoggedIn ? (
            <button
              type="button"
              className="mobile-menu__button"
              onClick={() => {
                onLogout();
                onClose();
              }}
            >
              {currentUser.name} | Salir
            </button>
          ) : (
            <button
              type="button"
              className="mobile-menu__button"
              onClick={() => {
                onClose();
                onOpenLogin();
              }}
            >
              Iniciar sesion
            </button>
          )}
        </div>
      </div>
    </div>
  );
}