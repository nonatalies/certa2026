import { lazy } from 'react';

// Lazy load heavy chart components for better performance
const YearsChartView = lazy(() => import('../../../components/charts/YearsChartView.jsx'));
const YearsDataTable = lazy(() => import('../components/YearsDataTable.jsx'));
const StatsTable = lazy(() => import('../components/StatsTable.jsx'));
const TrendChartView = lazy(() => import('../../../components/charts/TrendChartView.jsx'));
const SeasonChartView = lazy(() => import('../../../components/charts/SeasonChartView.jsx'));
const SeasonReadonlyView = lazy(() => import('../../../components/charts/SeasonReadonlyView.jsx'));
const EventsManager = lazy(() => import('../../events/components/EventsManager.jsx'));

export const analysisViews = [
  {
    id: 'years-chart',
    Component: YearsChartView,
    getProps: (data) => ({ data, title: 'Общий График' }),
  },
  {
    id: 'years-table',
    Component: YearsDataTable,
    getProps: (data) => ({ data }),
  },
  {
    id: 'stats-table',
    Component: StatsTable,
    getProps: (data) => ({ data }),
  },
  {
    id: 'trend-chart',
    Component: TrendChartView,
    getProps: (data) => ({ data }),
  },
  {
    id: 'season-chart',
    Component: SeasonChartView,
    getProps: (data) => ({ data }),
  },
  {
    id: 'season-readonly',
    Component: SeasonReadonlyView,
    getProps: () => ({}),
  },
  {
    id: 'events-manager',
    Component: EventsManager,
    getProps: () => ({ showYearSelector: true }),
  },
];
