import { Suspense } from 'react';
import PageLayout from '../components/layout/PageLayout.jsx';
import ErrorBoundary from '../components/ui/ErrorBoundary.jsx';
import {TrendChart, TrendInterpretation} from '../components/charts/TrendChartView.jsx';
import YearsChartView from '../components/charts/YearsChartView.jsx';
import StatsTable from '../features/analysis/components/StatsTable.jsx';
import YearsDataTable from '../features/analysis/components/YearsDataTable.jsx';
import SeasonChartView from '../components/charts/SeasonChartView.jsx';
import SeasonReadonlyView from '../components/charts/SeasonReadonlyView.jsx';
import EventsManager from '../features/events/components/EventsManager.jsx';
import {useProcessedData} from '../store/hooks/useProcessedData.js';

function ComponentLoader() {
  return (
    <div className="loading-state">
      Загрузка компонента...
    </div>
  );
}

export default function AnalysisPage() {
  const processed = useProcessedData();

  return (
    <PageLayout title="Статистика по SI">
      {/* График и статистика слева, таблица справа */}
      <div className="analysis-section">
        <div className="analysis-section__grid">
          {/* Левая колонка: график + статистика */}
          <div className="analysis-section__left">
            <ErrorBoundary>
              <Suspense fallback={<ComponentLoader />}>
                <YearsChartView data={processed} />
              </Suspense>
            </ErrorBoundary>
            <ErrorBoundary>
              <Suspense fallback={<ComponentLoader />}>
                <StatsTable data={processed} />
              </Suspense>
            </ErrorBoundary>
          </div>

          {/* Правая колонка: таблица */}
          <div className="analysis-section__right custom-height">
            <ErrorBoundary>
              <Suspense fallback={<ComponentLoader />}>
                <YearsDataTable data={processed} />
              </Suspense>
            </ErrorBoundary>
          </div>
        </div>

        {/* Секция Тренд: график слева, интерпретация справа */}
        <section>
          <h3 className="analysis-section__title">Trend (SI)</h3>
          <div className="analysis-section__grid reverse-direction">
            <div className="analysis-section__left">
              <ErrorBoundary>
                <Suspense fallback={<ComponentLoader />}>
                  <TrendInterpretation />
                </Suspense>
              </ErrorBoundary>
            </div>

            <div className="analysis-section__right">
              <ErrorBoundary>
                <Suspense fallback={<ComponentLoader />}>
                  <TrendChart />
                </Suspense>
              </ErrorBoundary>
            </div>
          </div>
        </section>

        {/* Секция Сезонность: график слева, индексы справа */}
        <section>
          <h3 className="analysis-section__title">Сезонность (SI)</h3>
          <div className="analysis-section__grid">
            <div className="analysis-section__left">
              <ErrorBoundary>
                <Suspense fallback={<ComponentLoader />}>
                  <SeasonReadonlyView />
                </Suspense>
              </ErrorBoundary>
            </div>

            <div className="analysis-section__right custom-height">
              <ErrorBoundary>
                <Suspense fallback={<ComponentLoader />}>
                  <SeasonChartView />
                </Suspense>
              </ErrorBoundary>
            </div>
          </div>
        </section>

        {/* Менеджер событий */}
        <section>
          <ErrorBoundary>
            <Suspense fallback={<ComponentLoader />}>
              <EventsManager showYearSelector={true} />
            </Suspense>
          </ErrorBoundary>
        </section>
      </div>
    </PageLayout>
  );
}