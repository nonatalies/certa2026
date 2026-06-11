import { useDatasetsContext } from "../../store/DatasetsContext.jsx";
import Card from '../ui/Card.jsx';
import {MONTHS} from '../../utils/constants/months.js';

export default function SeasonReadonlyView() {
  const { calculatedSeasonality } =
    useDatasetsContext();

  if (!calculatedSeasonality?.length) {
    return null;
  }

  return (
    <Card>
      <div className="season-grid">
        {calculatedSeasonality.map((item, i) => (
          <div key={i} className="season-item">
            <label className="season-item__label">{MONTHS[i]}</label>
            <input
              className="season-item__value"
              type="number"
              value={item?.value ?? ""}
              disabled
            />
          </div>
        ))}
      </div>
    </Card>
  );
}