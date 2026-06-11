import { useRef } from "react";
import { Line } from "react-chartjs-2";
import Card from "../../../components/ui/Card.jsx";
import {MONTHS} from '../../../utils/constants/months.js';
import {useChartResize} from '../../../utils/hooks/useChartResize.js';

export default function ChartView({ data }) {
  const chartRef = useRef(null);
  useChartResize(chartRef);

  if (!data?.length) return null;

  const labels = data.map((r) => MONTHS[r.month - 1] ?? r.month);

  const chartData = {
    labels,
    datasets: [
      {
        label: "SI",
        data: data.map((r) => r.SI),
        borderColor: "#CD4A8D", // Primary rose
        backgroundColor: "rgba(205, 74, 141, 0.1)",
      },
      {
        label: "SO",
        data: data.map((r) => r.SO),
        borderColor: "#E96969", // Secondary red
        backgroundColor: "rgba(233, 105, 105, 0.1)",
      },
    ],
  };

  return (
    <Card>
      <Line ref={chartRef} data={chartData} />
    </Card>
  );
}