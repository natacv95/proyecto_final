import usePopupClose from '../../hooks/usePopupClose';
import './PopupWithForm.css';

export default function PopupWithForm({
  title,
  isOpen,
  onClose,
  children,
  onSubmit,
  submitText,
  isValid,
  footer,
}) {
  usePopupClose(isOpen, onClose);

  if (!isOpen) return null;

  const handleOverlay = (event) => {
    if (event.target.classList.contains('popup')) {
      onClose();
    }
  };

  return (
    <div className="popup" onMouseDown={handleOverlay}>
      <div className="popup__container">
        <button type="button" className="popup__close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
        <h2 className="popup__title">{title}</h2>
        <form onSubmit={onSubmit} noValidate>
          {children}
          <button
            className={`popup__submit ${isValid ? 'popup__submit_active' : ''}`}
            type="submit"
            disabled={!isValid}
          >
            {submitText}
          </button>
          {footer}
        </form>
      </div>
    </div>
  );
}
