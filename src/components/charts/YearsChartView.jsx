import {MONTHS} from '../../utils/constants/months.js';
import Card from '../ui/Card.jsx';
import {Line} from 'react-chartjs-2';
import {useState, useMemo, useRef} from 'react';
import {getColor} from '../../utils/chart/colors.js';
import {useChartResize} from '../../utils/hooks/useChartResize.js';

export default function YearsChartView({ data, title }) {
  const [mode, setMode] = useState("years");
  const chartRef = useRef(null);
  useChartResize(chartRef);

  const chartData = useMemo(() => {
    if (!data || Object.keys(data).length === 0) return null;

    const years = Object.keys(data).sort();

    if (mode === "all") {
      const allLabels = years.flatMap((year) =>
        data[year]
          .sort((a, b) => a.month - b.month)
          .map((r) => `${MONTHS[r.month - 1]} ${year}`)
      );

      const allData = years.flatMap((year) =>
        data[year]
          .sort((a, b) => a.month - b.month)
          .map((r) => r.SI)
      );

      return {
        labels: allLabels,
        datasets: [
          {
            label: "SI",
            data: allData,
            borderColor: "#CD4A8D",
            backgroundColor: "rgba(205, 74, 141, 0.1)",
            tension: 0.3,
          },
        ],
      };
    }

    const monthLabels = [...Array(12)].map((_, i) => MONTHS[i]);

    const yearDatasets = years.map((year, index) => ({
      label: year,
      data: [...Array(12)].map((_, monthIndex) => {
        const found = data[year].find((r) => r.month === monthIndex + 1);
        return found?.SI ?? null;
      }),
      borderColor: getColor(index),
      tension: 0.3,
    }));

    return {
      labels: monthLabels,
      datasets: yearDatasets,
    };
  }, [data, mode]);

  if (!chartData) return null;

  return (
    <Card>
      <div className="toggle-group">
        <button
          className={`toggle-button ${mode === "all" ? "toggle-button--active" : ""}`}
          onClick={() => setMode("all")}
        >
          Все время
        </button>
        <button
          className={`toggle-button ${mode === "years" ? "toggle-button--active" : ""}`}
          onClick={() => setMode("years")}
        >
          По годам
        </button>
      </div>

      <Line ref={chartRef} data={chartData} />
    </Card>
  );
}