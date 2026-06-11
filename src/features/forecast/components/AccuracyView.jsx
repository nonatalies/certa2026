import {useDatasetsContext} from '../../../store/DatasetsContext.jsx';
import { getMapeQualityLabel, getR2QualityLabel } from '../utils/forecastHelpers.js';

export default function AccuracyView({ horizon }) {
  const { metrics } = useDatasetsContext();

  if (!metrics) {
    return null;
  }

  const { mape, rmse, r2 } = metrics;
  const mapeQuality = getMapeQualityLabel(mape);
  const r2Quality = getR2QualityLabel(r2);

  return (
    <div className="accuracy-metrics">
      <h3 className="accuracy-title">Качество модели</h3>

      <div className="metrics-grid">
        {/* MAPE */}
        <div className="metric-card metric-card--primary">
          <div className="metric-card__header">
            <span className="metric-card__label">MAPE</span>
            <span className="metric-card__badge">{mapeQuality}</span>
          </div>
          <div className="metric-card__value">{mape}%</div>
        </div>

        {/* RMSE */}
        <div className="metric-card">
          <div className="metric-card__header">
            <span className="metric-card__label">RMSE</span>
          </div>
          <div className="metric-card__value">{rmse}</div>
        </div>

        {/* R² */}
        <div className="metric-card metric-card--secondary">
          <div className="metric-card__header">
            <span className="metric-card__label">R²</span>
            <span className="metric-card__badge">{r2Quality}</span>
          </div>
          <div className="metric-card__value">{r2}</div>
        </div>
      </div>
    </div>
  );
}