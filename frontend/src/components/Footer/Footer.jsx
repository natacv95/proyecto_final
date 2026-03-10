import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© 2021 Supersite, Powered by News API</span>
      <div className="footer__links">
        <a href="/">Inicio</a>
        <a href="https://tripleten.com" target="_blank" rel="noreferrer">
          Practicum
        </a>
        <a className="footer__icon" href="https://github.com" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="footer__icon" href="https://facebook.com" target="_blank" rel="noreferrer">
          Facebook
        </a>
      </div>
    </footer>
  );
}