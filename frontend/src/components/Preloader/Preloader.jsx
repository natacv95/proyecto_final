import './Preloader.css';

export default function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader__spinner" />
      <p className="preloader__text">Buscando noticias...</p>
    </div>
  );
}
