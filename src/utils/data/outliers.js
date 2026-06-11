import { getIQRBounds } from './statistics.js';
import { OUTLIER_DETECTION } from '../constants/constants.js';

/**
 * @deprecated Use getIQRBounds from statistics.js instead
 */
export function getBounds(values) {
  return getIQRBounds(values, OUTLIER_DETECTION.IQR_MULTIPLIER);
}

export function detectOutliers(data) {
  const siValues = data.map(r => Number(r.SI));
  const soValues = data.map(r => Number(r.SO));
  const siBounds = getBounds(siValues);
  const soBounds = getBounds(soValues);

  const outliers = [];
  data.forEach((row) => {
    const si = Number(row.SI);
    const so = Number(row.SO);
    if (si < siBounds.min || si > siBounds.max) {
      outliers.push({
        type: "SI",
        value: si,
        month: row.month,
        normal: Math.round((siBounds.q1 + siBounds.q3) / 2),
      });
    }
    if (so < soBounds.min || so > soBounds.max) {
      outliers.push({
        type: "SO",
        value: so,
        month: row.month,
        normal: Math.round((soBounds.q1 + soBounds.q3) / 2),
      });
    }
  });

  return outliers;
}