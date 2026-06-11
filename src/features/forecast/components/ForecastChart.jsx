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

export default function ForecastChart({ forecast, mape }) {
  if (!forecast || forecast.length === 0 || mape == null) {
    return null;
  }

  // Рассчитываем доверительный интервал на основе MAPE
  const halfMape = mape / 2;

  const calculateBounds = (value) => {
    const margin = value * (halfMape / 100);
    return {
      upper: value + margin,
      lower: Math.max(0, value - margin)
    };
  };

  const getMonthName = (monthNumber) => {
    return MONTHS[monthNumber - 1] || monthNumber;
  };

  // Подготовка данных для interval plot (область с границами)
  const labels = forecast.map(item => `${getMonthName(item.month)} ${item.year}`);

  const data = {
    labels,
    datasets: [
      // Верхняя граница интервала
      {
        label: 'Верхняя граница',
        data: forecast.map(item => calculateBounds(item.value).upper),
        borderColor: 'rgba(233, 105, 105, 0.4)',
        backgroundColor: 'rgba(233, 105, 105, 0.1)',
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 0,
        tension: 0.3,
        fill: '+1',
        borderDash: [5, 5],
      },
      // Нижняя граница интервала
      {
        label: 'Нижняя граница',
        data: forecast.map(item => calculateBounds(item.value).lower),
        borderColor: 'rgba(233, 105, 105, 0.4)',
        backgroundColor: 'rgba(233, 105, 105, 0.1)',
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 0,
        tension: 0.3,
        fill: false,
        borderDash: [5, 5],
      },
      // Основная линия прогноза
      {
        label: 'Реалистичный сценарий',
        data: forecast.map(item => item.value),
        backgroundColor: '#CD4A8D',
        borderColor: '#CD4A8D',
        pointBackgroundColor: '#CD4A8D',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 2,
        tension: 0.3,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          usePointStyle: true,
          filter: (item) => item.text === 'Реалистичный сценарий',
          color: 'var(--md-sys-color-on-surface)',
          font: {
            size: 12,
            family: "'Roboto', sans-serif",
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#CD4A8D',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        filter: (tooltipItem) => tooltipItem.datasetIndex === 2,
        callbacks: {
          title: (context) => {
            const index = context[0].dataIndex;
            const item = forecast[index];
            return `${getMonthNameFull(item.month)} ${item.year}`;
          },
          label: (context) => {
            const value = context.parsed.y.toFixed(2);
            return `Прогноз: ${value}`;
          },
          afterBody: (context) => {
            const index = context[0].dataIndex;
            const item = forecast[index];
            const bounds = calculateBounds(item.value);
            return [
              ``,
              `Диапазон: ${bounds.lower.toFixed(2)} - ${bounds.upper.toFixed(2)}`,
              `Точность: ±${halfMape.toFixed(2)}%`
            ];
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: 'var(--md-sys-color-on-surface-variant)',
          font: {
            size: 11,
          },
        },
      },
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: 'var(--md-sys-color-on-surface-variant)',
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <Card>
      <div className="forecast-chart-container">
        <Line data={data} options={options} />
      </div>
    </Card>
  );
}
