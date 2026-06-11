import { MAPE_QUALITY, MAPE_LABELS } from '../../../utils/constants/constants.js';

export function getMapeQualityLabel(mape) {
  if (mape < MAPE_QUALITY.EXCELLENT) {
    return MAPE_LABELS.EXCELLENT;
  }
  if (mape < MAPE_QUALITY.GOOD) {
    return MAPE_LABELS.GOOD;
  }
  if (mape < MAPE_QUALITY.FAIR) {
    return MAPE_LABELS.FAIR;
  }
  return MAPE_LABELS.POOR;
}

export function getR2QualityLabel(r2) {
  if (r2 >= 0.95) {
    return 'Отличное';
  }
  if (r2 >= 0.85) {
    return 'Хорошее';
  }
  if (r2 >= 0.70) {
    return 'Удовлетворительное';
  }
  if (r2 >= 0.50) {
    return 'Слабое';
  }
  return 'Плохое';
}
