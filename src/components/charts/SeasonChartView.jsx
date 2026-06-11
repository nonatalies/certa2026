import { useMemo, useRef } from "react";
import { Bar } from "react-chartjs-2";
import {MONTHS} from '../../utils/constants/months.js';
import Card from '../ui/Card.jsx';
import {useDatasetsContext} from '../../store/DatasetsContext.jsx';
import {useChartResize} from '../../utils/hooks/useChartResize.js';

export default function SeasonChartView() {
  const { calculatedSeasonality } = useDatasetsContext();
  const chartRef = useRef(null);
  useChartResize(chartRef);

  const chartData = useMemo(() => {
    if (!calculatedSeasonality?.length) {
      return null;
    }

    return {
      labels: calculatedSeasonality.map(
        (m) => MONTHS[m.month - 1]
      ),

      datasets: [
        {
          label: "Сезонность",

          data: calculatedSeasonality.map(
            (m) => m.value
          ),

          backgroundColor: "#FFD9E5",
          borderColor: "#CD4A8D",
          borderWidth: 1,
        },
      ],
    };
  }, [calculatedSeasonality]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.5,
  };

  if (!chartData) {
    return null;
  }

  return (
    <Card>
      <Bar ref={chartRef} data={chartData} options={chartOptions} />
    </Card>
  );
}