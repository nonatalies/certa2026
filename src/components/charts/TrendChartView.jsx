import { useMemo, useRef } from "react";
import { Line } from "react-chartjs-2";
import Card from '../ui/Card.jsx';
import {useDatasetsContext} from '../../store/DatasetsContext.jsx';
import { buildInterpretation } from '../../utils/analysis/trendAnalysis.js';
import {useChartResize} from '../../utils/hooks/useChartResize.js';

export function TrendChart() {
  const { trendSeries } = useDatasetsContext();
  const chartRef = useRef(null);
  useChartResize(chartRef);

  const chartData = useMemo(() => {
    if (!trendSeries?.length) return null;

    return {
      labels: trendSeries.map(
        (r) => `${r.year}-${String(r.month).padStart(2, "0")}`
      ),
      datasets: [
        {
          label: "SI",
          data: trendSeries.map((r) => r.SI),
          borderWidth: 1,
          borderColor: "#CD4A8D",
          backgroundColor: "rgba(205, 74, 141, 0.1)",
        },
        {
          label: "Тренд",
          data: trendSeries.map((r) => r.trend),
          borderWidth: 2,
          borderColor: "#E96969",
          backgroundColor: "rgba(233, 105, 105, 0.1)",
        },
      ],
    };
  }, [trendSeries]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.5,
  };

  if (!chartData) return null;

  return (
    <Card>
      <Line ref={chartRef} data={chartData} options={chartOptions} />
    </Card>
  );
}

export function TrendInterpretation() {
  const { trendSeries } = useDatasetsContext();

  const interpretation = useMemo(() => {
    if (!trendSeries?.length) return null;
    return buildInterpretation(
      trendSeries.filter((r) => r.trend != null)
    );
  }, [trendSeries]);

  if (!interpretation) return null;

  return (
    <div className="trend-interpretation">
      <div className="trend-overall">
        {interpretation.overall}
      </div>

      <div className="trend-segments">
        {interpretation.segments.map((text) => (
          <div key={text}>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrendChartView() {
  return (
    <>
      <TrendChart />
      <TrendInterpretation />
    </>
  );
}