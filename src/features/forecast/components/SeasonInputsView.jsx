import { useDatasetsContext } from "../../../store/DatasetsContext.jsx";
import Card from '../../../components/ui/Card.jsx';
import {MONTHS} from '../../../utils/constants/months.js';

export default function SeasonInputsView() {
  const {
    seasonality,
    setSeasonality,
    calculatedSeasonality,
  } = useDatasetsContext();

  if (!calculatedSeasonality?.length) {
    return null;
  }

  const handleChange = (index, newValue) => {
    const updated = [...seasonality];

    updated[index] =
      newValue === ""
        ? null
        : Number(Number(newValue).toFixed(2));

    setSeasonality(updated);
  };

  return (
    <Card title="Сезонность (SI) — редактирование">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
        }}
      >
        {MONTHS.map((month, i) => {
          const base = calculatedSeasonality[i]?.value ?? 0;
          const override = seasonality[i];

          // важно: override НЕ блокирует обновление base
          const value =
            override != null ? override : base;

          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <label>{month}</label>

              <input
                type="number"
                step="0.01"
                value={value}
                onChange={(e) =>
                  handleChange(i, e.target.value)
                }
              />
            </div>
          );
        })}
      </div>
    </Card>
  );
}