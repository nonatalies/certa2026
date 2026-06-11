import {useDatasetsContext} from '../../../store/DatasetsContext.jsx';
import {useState} from 'react';
import Card from '../../../components/ui/Card.jsx';
import {MONTHS} from '../../../utils/constants/months.js';

export default function EventsManager({ showYearSelector = false }) {
  const { events, addEvent, removeEvent, processed } = useDatasetsContext();

  const years = Object.keys(processed || {});
  const [year, setYear] = useState(years[0] || "");

  const [type, setType] = useState("promo");

  const [name, setName] = useState("");
  const [month, setMonth] = useState(1);
  const [endMonth, setEndMonth] = useState(1);

  const [impact, setImpact] = useState("");
  const [drop, setDrop] = useState("");
  const [competitorName, setCompetitorName] = useState("");
  const [ongoing, setOngoing] = useState(true);


  const reset = () => {
    setName("");
    setMonth(1);
    setEndMonth(1);
    setImpact("");
    setDrop("");
    setCompetitorName("");
    setOngoing(true);
    if (showYearSelector) {
      setYear(years[0] || "");
    }
  };

  const handleSave = () => {
    const baseEvent = {
      month: Number(month),
      endMonth: type === "competitor" && ongoing ? null : Number(endMonth),
    };

    if (showYearSelector) {
      baseEvent.year = Number(year);
    }

    if (type === "promo") {
      addEvent({
        ...baseEvent,
        type: "promo",
        name,
        impact: Number(impact),
      });
    }

    if (type === "competitor") {
      addEvent({
        ...baseEvent,
        type: "competitor",
        name: competitorName,
        impact: -Math.abs(Number(drop)),
        ongoing,
      });
    }

    reset();
  };

  return (
    <Card title="Управление событиями (маркетинг)">
      <div className="event-form__row">
        <div className="event-form__field">
          <label className="md-typescale-label-medium">Тип события</label>
          <select
            className="md-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="promo">Акция</option>
            <option value="competitor">Конкурент</option>
          </select>
        </div>

        {type === "promo" && (
          <div className="event-form__field">
            <label className="md-typescale-label-medium">Название акции</label>
            <input
              className="md-text-field__input"
              placeholder="Название акции"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        {type === "competitor" && (
          <div className="event-form__field">
            <label className="md-typescale-label-medium">Название конкурента</label>
            <input
              className="md-text-field__input"
              placeholder="Название конкурента"
              value={competitorName}
              onChange={(e) => setCompetitorName(e.target.value)}
            />
          </div>
        )}

        <div className="event-form__field">
          <label className="md-typescale-label-medium">Месяц начала</label>
          <select
            className="md-select"
            value={month}
            onChange={(e) => {
              const newMonth = e.target.value;
              setMonth(newMonth);
              // Синхронизируем endMonth если он меньше
              if (Number(endMonth) < Number(newMonth)) {
                setEndMonth(newMonth);
              }
            }}
          >
            {MONTHS.map((m, i) => (
              <option key={i} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="event-form__field">
          <label className="md-typescale-label-medium">Месяц окончания</label>
          <select
            className="md-select"
            value={endMonth}
            onChange={(e) => setEndMonth(e.target.value)}
            disabled={type === "competitor" && ongoing}
          >
            {MONTHS.map((m, i) => (
              <option key={i} value={i + 1} disabled={i + 1 < Number(month)}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {showYearSelector && (
          <div className="event-form__field">
            <label className="md-typescale-label-medium">Год</label>
            <select
              className="md-select"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        )}

        {type === "promo" && (
          <div className="event-form__field">
            <label className="md-typescale-label-medium">Влияние (%)</label>
            <input
              className="md-text-field__input"
              type="number"
              placeholder="Влияние (%)"
              value={impact}
              onChange={(e) => setImpact(e.target.value)}
            />
          </div>
        )}

        {type === "competitor" && (
          <>
            <div className="event-form__field">
              <label className="md-typescale-label-medium">Падение продаж (%)</label>
              <input
                className="md-text-field__input"
                type="number"
                placeholder="Падение продаж (%)"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
              />
            </div>

            <div className="event-form__field">
              <label className="md-checkbox">
                <input
                  type="checkbox"
                  checked={ongoing}
                  onChange={(e) => setOngoing(e.target.checked)}
                />
                <span className="md-checkbox__box"></span>
                <span className="md-checkbox__label">Продолжается</span>
              </label>
            </div>
          </>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="md-button md-button--filled" onClick={handleSave}>
          Сохранить событие
        </button>
      </div>

      <div className="event-divider" />

      <h4 className="md-typescale-title-medium">Активные события</h4>

      <div className="event-list">
        {events.length === 0 ? (
          <div className="md-typescale-body-medium" style={{color: 'var(--md-sys-color-on-surface-variant)'}}>
            Нет активных событий
          </div>
        ) : (
          events.map((e) => {
            const periodText = e.endMonth && e.endMonth !== e.month
              ? `${MONTHS[e.month - 1]} - ${MONTHS[e.endMonth - 1]}`
              : MONTHS[e.month - 1];

            return (
              <div key={e.id} className="event-item">
                <div className="event-item__main">
                  <b className="md-typescale-body-large">{e.name}</b>
                  <span className="md-chip">{e.type === 'promo' ? 'Акция' : 'Конкурент'}</span>
                  {e.type === 'competitor' && e.ongoing && (
                    <span className="md-chip">
                      Постоянно
                    </span>
                  )}
                </div>

                <div className="md-typescale-body-medium">
                  {periodText}
                  {e.year && ` ${e.year}`}
                </div>
                <div className="md-typescale-body-medium"><b>{e.impact}%</b></div>

                <button className="md-button md-button--text md-button--error" onClick={() => removeEvent(e.id)}>
                  Удалить
                </button>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
