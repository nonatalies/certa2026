import {MONTHS} from '../../../utils/constants/months.js';

export default function OutliersPanel({
                                        outliers,
                                        history,
                                        onExclude,
                                        onSmooth,
                                        onUndo,
                                      }) {
  if (!outliers.length && !history.length) return null;

  return (
    <div className="outliers-panel">
      <div className="outliers-panel__header">
        <h3 className="outliers-panel__title">
          {outliers.length ? `Обнаружены выбросы (${outliers.length})` : "Все обработано"}
        </h3>
        {!!history.length && (
          <button
            className="md-button md-button--text"
            onClick={onUndo}
          >
            <span className="material-symbols-outlined">undo</span>
            Отменить
          </button>
        )}
      </div>

      {outliers.length > 0 && (
        <div className="outliers-panel__list">
          {outliers.map((o, i) => (
            <div key={i} className="outliers-panel__item">
              <div className="outliers-panel__info">
                <span className="outliers-panel__month">{MONTHS[o.month - 1] ?? o.month}</span>
                <span className="outliers-panel__details">
                  {o.value} ({o.type}) • норма ~{o.normal}
                </span>
              </div>
              <div className="outliers-panel__actions">
                <button
                  className="md-button md-button--text md-button--small"
                  onClick={() => onExclude(o)}
                  title="Исключить из расчётов"
                >
                  <span className="material-symbols-outlined">close</span>
                  Исключить
                </button>
                <button
                  className="md-button md-button--filled md-button--small"
                  onClick={() => onSmooth(o)}
                  title="Сгладить значение"
                >
                  <span className="material-symbols-outlined">check</span>
                  Сгладить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}