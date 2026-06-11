import { useState, useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import Card from '../../../components/ui/Card.jsx';
import { useDatasetsContext } from '../../../store/DatasetsContext.jsx';
import { MONTHS } from '../../../utils/constants/months.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function ScenarioChart({ horizon, mode, setMode, seasonalityCoef, marketingCoef, pessSeasonalityCoef, pessMarketingCoef }) {
  const { holtWintersForecast, finalSeasonality, futureEvents, mape } = useDatasetsContext();

  const scenarios = useMemo(() => {
    if (!holtWintersForecast || !finalSeasonality) return null;

    // Реалистичный сценарий (базовый)
    const realistic = holtWintersForecast({ horizon });

    // Оптимистичный: сезонность и маркетинг по коэффициентам
    const optimistic = calculateOptimistic(
      realistic,
      finalSeasonality,
      futureEvents,
      horizon,
      holtWintersForecast,
      seasonalityCoef,
      marketingCoef
    );

    // Пессимистичный: сезонность и маркетинг по коэффициентам
    const pessimistic = calculatePessimistic(
      realistic,
      finalSeasonality,
      horizon,
      holtWintersForecast,
      pessSeasonalityCoef,
      pessMarketingCoef
    );

    return {
      realistic: realistic.forecast || [],
      optimistic,
      pessimistic
    };
  }, [holtWintersForecast, finalSeasonality, futureEvents, horizon, seasonalityCoef, marketingCoef, pessSeasonalityCoef, pessMarketingCoef]);

  const chartData = useMemo(() => {
    if (!scenarios || !mape) return null;

    const { realistic, optimistic, pessimistic } = scenarios;

    const getMonthName = (monthNumber) => MONTHS[monthNumber - 1] || monthNumber;
    const labels = realistic.map(item => getMonthName(item.month));

    // Функция расчета доверительного интервала (из ForecastChart)
    const halfMape = mape / 2;
    const calculateBounds = (value) => {
      const margin = value * (halfMape / 100);
      return {
        upper: value + margin,
        lower: Math.max(0, value - margin)
      };
    };

    const datasets = [];

    if (mode === 'all' || mode === 'optimistic') {
      datasets.push({
        label: 'Оптимистичный',
        data: optimistic.map(item => item.value),
        borderColor: '#E96969',
        backgroundColor: 'rgba(233, 105, 105, 0.1)',
        pointBackgroundColor: '#E96969',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: mode === 'optimistic' ? 5 : 3,
        borderWidth: 2,
        tension: 0.3,
      });
    }

    // Для реалистичного сценария добавляем доверительный интервал
    if (mode === 'realistic') {
      // Верхняя граница
      datasets.push({
        label: 'Верхняя граница',
        data: realistic.map(item => calculateBounds(item.value).upper),
        borderColor: 'rgba(233, 105, 105, 0.4)',
        backgroundColor: 'rgba(233, 105, 105, 0.1)',
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 5,
        tension: 0.3,
        fill: '+1',
        borderDash: [5, 5],
      });
      // Нижняя граница
      datasets.push({
        label: 'Нижняя граница',
        data: realistic.map(item => calculateBounds(item.value).lower),
        borderColor: 'rgba(233, 105, 105, 0.4)',
        backgroundColor: 'rgba(233, 105, 105, 0.1)',
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 5,
        tension: 0.3,
        fill: false,
        borderDash: [5, 5],
      });
    }

    if (mode === 'all' || mode === 'realistic') {
      datasets.push({
        label: 'Реалистичный',
        data: realistic.map(item => item.value),
        borderColor: '#CD4A8D',
        backgroundColor: 'rgba(205, 74, 141, 0.1)',
        pointBackgroundColor: '#CD4A8D',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: mode === 'realistic' ? 5 : 3,
        borderWidth: 2,
        tension: 0.3,
      });
    }

    if (mode === 'all' || mode === 'pessimistic') {
      datasets.push({
        label: 'Пессимистичный',
        data: pessimistic.map(item => item.value),
        borderColor: '#AB8C2E',
        backgroundColor: 'rgba(171, 140, 46, 0.1)',
        pointBackgroundColor: '#AB8C2E',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: mode === 'pessimistic' ? 5 : 3,
        borderWidth: 2,
        tension: 0.3,
      });
    }

    return { labels, datasets };
  }, [scenarios, mode, mape]);

  if (!chartData) return null;

  return (
    <Card>
      <div className="toggle-group">
        <button
          className={`toggle-button ${mode === 'all' ? 'toggle-button--active' : ''}`}
          onClick={() => setMode('all')}
        >
          Все прогнозы
        </button>
        <button
          className={`toggle-button ${mode === 'optimistic' ? 'toggle-button--active' : ''}`}
          onClick={() => setMode('optimistic')}
        >
          Оптимистичный
        </button>
        <button
          className={`toggle-button ${mode === 'realistic' ? 'toggle-button--active' : ''}`}
          onClick={() => setMode('realistic')}
        >
          Реалистичный
        </button>
        <button
          className={`toggle-button ${mode === 'pessimistic' ? 'toggle-button--active' : ''}`}
          onClick={() => setMode('pessimistic')}
        >
          Пессимистичный
        </button>
      </div>

      <div style={{ height: '400px', padding: 'var(--md-sys-spacing-4)' }}>
        <Line
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: mode === 'all',
                position: 'top',
                labels: {
                  filter: (item) => item.text !== 'Верхняя граница' && item.text !== 'Нижняя граница',
                },
              },
              tooltip: {
                mode: 'index',
                intersect: false,
                callbacks: {
                  afterBody: function(tooltipItems) {
                    if (mode === 'realistic') {
                      // Находим основное значение (Реалистичный)
                      const realisticItem = tooltipItems.find(item => item.dataset.label === 'Реалистичный');
                      const upperItem = tooltipItems.find(item => item.dataset.label === 'Верхняя граница');
                      const lowerItem = tooltipItems.find(item => item.dataset.label === 'Нижняя граница');

                      if (realisticItem && upperItem && lowerItem) {
                        const realistic = realisticItem.parsed.y;
                        const upper = upperItem.parsed.y;
                        const lower = lowerItem.parsed.y;
                        const halfMape = mape / 2;

                        return [
                          '',
                          `Доверительный интервал (±${halfMape.toFixed(1)}%):`,
                          `От ${lower.toFixed(2)} до ${upper.toFixed(2)}`
                        ];
                      }
                    }
                    return [];
                  }
                }
              }
            },
            scales: {
              y: {
                min: 0,
                max: 250,
                ticks: {
                  stepSize: 50
                }
              },
              x: {
                ticks: {
                  maxRotation: 0,
                  minRotation: 0,
                  autoSkip: false
                }
              }
            }
          }}
        />
      </div>
    </Card>
  );
}

// Функция расчета оптимистичного сценария
function calculateOptimistic(realistic, finalSeasonality, futureEvents, horizon, holtWintersForecast, seasonalityCoef = 1.2, marketingCoef = 15) {
  // seasonalityCoef: 1-1.5 (множитель сезонности)
  // marketingCoef: 0-30 (процент прироста для маркетинга/акций)

  return realistic.forecast.map(item => {
    // Применяем коэффициент сезонности (множитель 1-1.5)
    let adjustedValue = item.value * seasonalityCoef;

    // Если есть промо-акции, применяем коэффициент маркетинга (процентный прирост)
    if (item.promoCount > 0) {
      const marketingAdjustment = marketingCoef / 100; // конвертируем в доли
      adjustedValue = adjustedValue * (1 + marketingAdjustment);
    }

    return {
      ...item,
      value: Number(adjustedValue.toFixed(2))
    };
  });
}

// Функция расчета пессимистичного сценария
function calculatePessimistic(realistic, finalSeasonality, horizon, holtWintersForecast, pessSeasonalityCoef = 0.7, pessMarketingCoef = -15) {
  // pessSeasonalityCoef: 0.5-1 (множитель сезонности)
  // pessMarketingCoef: -30-0 (процент уменьшения для маркетинга/акций)

  return realistic.forecast.map(item => {
    // Применяем коэффициент сезонности (множитель 0.5-1)
    let adjustedValue = item.value * pessSeasonalityCoef;

    // Если есть промо-акции, применяем коэффициент маркетинга (процентное уменьшение)
    if (item.promoCount > 0) {
      const marketingAdjustment = pessMarketingCoef / 100; // конвертируем в доли (будет отрицательным)
      // Применяем уменьшение, но не меньше 0
      adjustedValue = Math.max(0, adjustedValue * (1 + marketingAdjustment));
    }

    return {
      ...item,
      value: Number(adjustedValue.toFixed(2))
    };
  });
}
