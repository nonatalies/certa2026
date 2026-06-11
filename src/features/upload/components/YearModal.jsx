import { useEffect, useState } from "react";

export default function YearModal({ open, onClose, onConfirm }) {
  const [year, setYear] = useState("");

  useEffect(() => {
    if (open) {
      // Устанавливаем текущий год при открытии модалки
      setYear(new Date().getFullYear().toString());

      const onEsc = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onEsc);
      return () => window.removeEventListener("keydown", onEsc);
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal-dialog"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h3 className="modal-dialog__title md-typescale-headline-small">Выберите год</h3>

        <input
          className="md-text-field md-text-field--outlined"
          type="number"
          placeholder="например 2025"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <div className="modal-dialog__actions">
          <button className="md-button md-button--text" onClick={onClose}>
            Отмена
          </button>

          <button
            className="md-button md-button--filled"
            onClick={() => {
              if (!year) return;
              onConfirm(Number(year));
              onClose();
            }}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}