import { lazy, Suspense } from 'react';
import { Routes, Route } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";

const UploadPage = lazy(() => import("../pages/UploadPage"));
const AnalysisPage = lazy(() => import('../pages/AnalysisPage'));
const ForecastPage = lazy(() => import('../pages/ForecastPage'));

function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontSize: '18px',
      color: '#666'
    }}>
      Загрузка...
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<PageLoader />}>
              <UploadPage />
            </Suspense>
          }
        />
        <Route
          path="analysis"
          element={
            <Suspense fallback={<PageLoader />}>
              <AnalysisPage />
            </Suspense>
          }
        />
        <Route
          path="forecast"
          element={
            <Suspense fallback={<PageLoader />}>
              <ForecastPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}