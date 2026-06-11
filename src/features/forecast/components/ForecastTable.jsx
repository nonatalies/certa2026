import { useMemo } from 'react';
import Card from '../../../components/ui/Card.jsx';
import { useDatasetsContext } from '../../../store/DatasetsContext.jsx';
import { MONTHS } from '../../../utils/constants/months.js';

export default function ForecastTable({ forecast, horizon, seasonalityCoef, marketingCoef, pessSeasonalityCoef, pessMarketingCoef }) {
  const { holtWintersForecast, finalSeasonality, futureEvents } = useDatasetsContext();

  const getMonthName = (monthNumber) => {
    return MONTHS[monthNumber - 1] || monthNumber;
  };

  // Рассчитываем все сценарии
  const scenarios = useMemo(() => {
    if (!holtWintersForecast || !finalSeasonality) return null;

    const realistic = holtWintersForecast({ horizon });

    // Оптимистичный - используем те же коэффициенты что и в графике
    const optimistic = realistic.forecast.map(item => {
      // Применяем коэффициент сезонности (множитель 1-1.5)
      let adjustedValue = item.value * seasonalityCoef;

      // Если есть промо-акции, применяем коэффициент маркетинга (процентный прирост)
      if (item.promoCount > 0) {
        const marketingAdjustment = marketingCoef / 100;
        adjustedValue = adjustedValue * (1 + marketingAdjustment);
      }

      return Number(adjustedValue.toFixed(2));
    });

    // Пессимистичный - используем те же коэффициенты что и в графике
    const pessimistic = realistic.forecast.map(item => {
      // Применяем коэффициент сезонности (множитель 0.5-1)
      let adjustedValue = item.value * pessSeasonalityCoef;

      // Если есть промо-акции, применяем коэффициент маркетинга (процентное уменьшение)
      if (item.promoCount > 0) {
        const marketingAdjustment = pessMarketingCoef / 100;
        // Применяем уменьшение, но не меньше 0
        adjustedValue = Math.max(0, adjustedValue * (1 + marketingAdjustment));
      }

      return Number(adjustedValue.toFixed(2));
    });

    return { optimistic, pessimistic };
  }, [holtWintersForecast, finalSeasonality, futureEvents, horizon, seasonalityCoef, marketingCoef, pessSeasonalityCoef, pessMarketingCoef]);

  if (!scenarios) return null;

  return (
    <Card>
      <div className="data-table-container">
        <table className="md-table">
          <thead>
          <tr>
            <th>Год</th>
            <th>Месяц</th>
            <th>Индекс сезонности</th>
            <th>Реалистичный прогноз</th>
            <th>Оптимистичный прогноз</th>
            <th>Пессимистичный прогноз</th>
          </tr>
          </thead>

          <tbody>
          {forecast.map((row, idx) => (
            <tr key={idx}>
              <td>{row.year}</td>
              <td>{getMonthName(row.month)}</td>
              <td>{row.seasonality}</td>
              <td>{row.value}</td>
              <td>{scenarios.optimistic[idx]}</td>
              <td>{scenarios.pessimistic[idx]}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
