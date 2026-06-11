import { useState } from 'react';
import PageLayout from '../components/layout/PageLayout.jsx';
import ErrorBoundary from '../components/ui/ErrorBoundary.jsx';
import AccuracyView from '../features/forecast/components/AccuracyView.jsx';
import ForecastTable from '../features/forecast/components/ForecastTable.jsx';
import ScenarioChart from '../features/forecast/components/ScenarioChart.jsx';
import ScenarioControls from '../features/forecast/components/ScenarioControls.jsx';
import FutureEventsManager from '../features/events/components/FutureEventsManager.jsx';
import { FORECAST_DEFAULTS } from '../utils/constants/constants.js';
import {useDatasetsContext} from '../store/DatasetsContext.jsx';

export default function ForecastPage() {
  const [horizon, setHorizon] = useState(FORECAST_DEFAULTS.HORIZON);
  const [scenarioMode, setScenarioMode] = useState('realistic');
  // Оптимистичный
  const [seasonalityCoef, setSeasonalityCoef] = useState(1.2); // 1-1.5
  const [marketingCoef, setMarketingCoef] = useState(15); // 0-30
  // Пессимистичный
  const [pessSeasonalityCoef, setPessSeasonalityCoef] = useState(0.7); // 0.5-1
  const [pessMarketingCoef, setPessMarketingCoef] = useState(-15); // -30-0
  const { holtWintersForecast, mape } = useDatasetsContext();

  const result = holtWintersForecast({
    horizon: horizon,
  });

  const forecast12 = result.forecast || [];

  return (
    <PageLayout title="Прогнозирование">
      {/* График сценариев слева, контролы справа */}
      <div className="analysis-section__grid" style={{ marginBottom: 'var(--md-sys-spacing-6)' }}>
        <div className="analysis-section__left">
          <ErrorBoundary>
            <ScenarioChart
              horizon={horizon}
              mode={scenarioMode}
              setMode={setScenarioMode}
              seasonalityCoef={seasonalityCoef}
              marketingCoef={marketingCoef}
              pessSeasonalityCoef={pessSeasonalityCoef}
              pessMarketingCoef={pessMarketingCoef}
            />
          </ErrorBoundary>
        </div>

        <div className="analysis-section__right custom-height">
          <ErrorBoundary>
            <AccuracyView horizon={horizon} />
          </ErrorBoundary>
          <ErrorBoundary>
            <ScenarioControls
              horizon={horizon}
              setHorizon={setHorizon}
              mode={scenarioMode}
              seasonalityCoef={seasonalityCoef}
              setSeasonalityCoef={setSeasonalityCoef}
              marketingCoef={marketingCoef}
              setMarketingCoef={setMarketingCoef}
              pessSeasonalityCoef={pessSeasonalityCoef}
              setPessSeasonalityCoef={setPessSeasonalityCoef}
              pessMarketingCoef={pessMarketingCoef}
              setPessMarketingCoef={setPessMarketingCoef}
            />
          </ErrorBoundary>
        </div>
      </div>

      {/* Таблица прогнозов на всю ширину */}
      <div style={{ marginBottom: 'var(--md-sys-spacing-6)' }}>
        <ErrorBoundary>
          <ForecastTable
            forecast={forecast12}
            horizon={horizon}
            seasonalityCoef={seasonalityCoef}
            marketingCoef={marketingCoef}
            pessSeasonalityCoef={pessSeasonalityCoef}
            pessMarketingCoef={pessMarketingCoef}
          />
        </ErrorBoundary>
      </div>

      <ErrorBoundary>
        <FutureEventsManager />
      </ErrorBoundary>
    </PageLayout>
  );
}