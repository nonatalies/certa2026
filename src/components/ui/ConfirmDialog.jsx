import { useEffect } from "react";

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  useEffect(() => {
    if (open) {
      const onEsc = (e) => {
        if (e.key === "Escape") onCancel();
      };
      window.addEventListener("keydown", onEsc);
      return () => window.removeEventListener("keydown", onEsc);
    }
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onCancel}>
      <div
        className="modal-dialog"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h3 className="modal-dialog__title md-typescale-headline-small">{title}</h3>

        <p className="modal-dialog__message md-typescale-body-medium">{message}</p>

        <div className="modal-dialog__actions">
          <button className="md-button md-button--text" onClick={onCancel}>
            Отмена
          </button>

          <button
            className="md-button md-button--filled"
            onClick={onConfirm}
          >
            Перезаписать
          </button>
        </div>
      </div>
    </div>
  );
}
