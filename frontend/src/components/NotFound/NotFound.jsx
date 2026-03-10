import './NotFound.css';

export default function NotFound({ type = 'empty', message = '' }) {
  if (type === 'error') {
    return (
      <div className="not-found">
        <h3 className="not-found__title">Error</h3>
        <p className="not-found__text">{message}</p>
      </div>
    );
  }

  return (
    <div className="not-found">
      <div className="not-found__icon">:(</div>
      <h3 className="not-found__title">No se encontro nada</h3>
      <p className="not-found__text">Lo sentimos, pero no hay nada que coincida con tus terminos de busqueda.</p>
    </div>
  );
}