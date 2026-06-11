export default function ScenarioControls({
  horizon,
  setHorizon,
  mode,
  seasonalityCoef,
  setSeasonalityCoef,
  marketingCoef,
  setMarketingCoef,
  pessSeasonalityCoef,
  setPessSeasonalityCoef,
  pessMarketingCoef,
  setPessMarketingCoef
}) {
  return (
    <div className="forecast-adjustments">
      {/* Горизонт прогнозирования */}
      <div className="forecast-adjustment">
        <label className="md-typescale-label-medium">Горизонт планирования</label>
        <select
          value={horizon}
          onChange={(e) => setHorizon(Number(e.target.value))}
          className="md-select"
        >
          <option value={3}>3 месяца</option>
          <option value={6}>6 месяцев</option>
          <option value={12}>12 месяцев</option>
        </select>
      </div>

      {/* Слайдеры для оптимистичного сценария */}
      {mode === 'optimistic' && (
        <>
          {/* Сезонность */}
          <div className="forecast-adjustment">
            <label className="forecast-adjustment__label">
              <span className="forecast-adjustment__title">Сезонность</span>
              <span className="forecast-adjustment__value">{seasonalityCoef.toFixed(2)}</span>
            </label>
            <div className="forecast-adjustment__slider-container">
              <span className="forecast-adjustment__min">1.0</span>
              <input
                type="range"
                min="1"
                max="1.5"
                step="0.01"
                value={seasonalityCoef}
                onChange={(e) => setSeasonalityCoef(Number(e.target.value))}
                className="forecast-adjustment__slider"
                style={{'--value': ((seasonalityCoef - 1) / (1.5 - 1)) * 100 + '%'}}
              />
              <span className="forecast-adjustment__max">1.5</span>
            </div>
          </div>

          {/* Маркетинг */}
          <div className="forecast-adjustment" style={{ marginTop: 'var(--md-sys-spacing-2)' }}>
            <label className="forecast-adjustment__label">
              <span className="forecast-adjustment__title">Маркетинг</span>
              <span className="forecast-adjustment__value">{marketingCoef}%</span>
            </label>
            <div className="forecast-adjustment__slider-container">
              <span className="forecast-adjustment__min">0%</span>
              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={marketingCoef}
                onChange={(e) => setMarketingCoef(Number(e.target.value))}
                className="forecast-adjustment__slider"
                style={{'--value': (marketingCoef / 30) * 100 + '%'}}
              />
              <span className="forecast-adjustment__max">30%</span>
            </div>
          </div>
        </>
      )}

      {/* Слайдеры для пессимистичного сценария */}
      {mode === 'pessimistic' && (
        <>
          {/* Сезонность */}
          <div className="forecast-adjustment">
            <label className="forecast-adjustment__label">
              <span className="forecast-adjustment__title">Сезонность</span>
              <span className="forecast-adjustment__value">{pessSeasonalityCoef.toFixed(2)}</span>
            </label>
            <div className="forecast-adjustment__slider-container">
              <span className="forecast-adjustment__min">0.5</span>
              <input
                type="range"
                min="0.5"
                max="1"
                step="0.01"
                value={pessSeasonalityCoef}
                onChange={(e) => setPessSeasonalityCoef(Number(e.target.value))}
                className="forecast-adjustment__slider"
                style={{'--value': ((pessSeasonalityCoef - 0.5) / (1 - 0.5)) * 100 + '%'}}
              />
              <span className="forecast-adjustment__max">1.0</span>
            </div>
          </div>

          {/* Маркетинг */}
          <div className="forecast-adjustment" style={{ marginTop: 'var(--md-sys-spacing-2)' }}>
            <label className="forecast-adjustment__label">
              <span className="forecast-adjustment__title">Маркетинг</span>
              <span className="forecast-adjustment__value">{pessMarketingCoef}%</span>
            </label>
            <div className="forecast-adjustment__slider-container">
              <span className="forecast-adjustment__min">-30%</span>
              <input
                type="range"
                min="-30"
                max="0"
                step="1"
                value={pessMarketingCoef}
                onChange={(e) => setPessMarketingCoef(Number(e.target.value))}
                className="forecast-adjustment__slider"
                style={{'--value': ((pessMarketingCoef - (-30)) / (0 - (-30))) * 100 + '%'}}
              />
              <span className="forecast-adjustment__max">0%</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
