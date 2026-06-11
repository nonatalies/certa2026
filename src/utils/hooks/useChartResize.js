import { useEffect, useRef } from 'react';

/**
 * Хук для плавной перерисовки графиков при изменении размера окна
 * или других событиях изменения layout
 */
export function useChartResize(chartRef) {
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      // Debounce для оптимизации
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        // Обновляем размер графика через Chart.js API
        if (chartRef?.current) {
          chartRef.current.resize();
        }
      }, 150);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('sidebar-toggle', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('sidebar-toggle', handleResize);
      clearTimeout(timeoutRef.current);
    };
  }, [chartRef]);
}
