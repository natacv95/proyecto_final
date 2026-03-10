import { NavLink } from 'react-router-dom';
import './Navigation.css';

export default function Navigation({ theme, isLoggedIn, currentUser, onOpenLogin, onLogout }) {
  return (
    <nav className={`navigation navigation_theme_${theme}`}>
      <NavLink to="/" className={({ isActive }) => `navigation__link ${isActive ? 'navigation__link_active' : ''}`}>
        Inicio
      </NavLink>

      {isLoggedIn && (
        <NavLink
          to="/saved-news"
          className={({ isActive }) => `navigation__link ${isActive ? 'navigation__link_active' : ''}`}
        >
          Articulos guardados
        </NavLink>
      )}

      {isLoggedIn ? (
        <button type="button" className="navigation__button navigation__button_user" onClick={onLogout}>
          {currentUser.name}
          <span className="navigation__icon">Salir</span>
        </button>
      ) : (
        <button type="button" className="navigation__button" onClick={onOpenLogin}>
          Iniciar sesion
        </button>
      )}
    </nav>
  );
}