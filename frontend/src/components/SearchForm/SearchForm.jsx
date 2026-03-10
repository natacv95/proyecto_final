import { useState } from 'react';
import './SearchForm.css';

export default function SearchForm({ query, setQuery, onSubmit }) {
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!query.trim()) {
      setError('Por favor, introduce una palabra clave');
      return;
    }

    setError('');
    onSubmit(query.trim());
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <input
        className="search-form__input"
        type="text"
        placeholder="Introduce un tema"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="search-form__button" type="submit">
        Buscar
      </button>
      {error && <span className="search-form__error">{error}</span>}
    </form>
  );
}
