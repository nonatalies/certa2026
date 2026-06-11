export const TREND_THRESHOLDS = {
  FLAT: 0.5,
  ACCELERATED: 6,
};

export const MAPE_QUALITY = {
  EXCELLENT: 10,
  GOOD: 20,
  FAIR: 50,
};

export const MAPE_LABELS = {
  EXCELLENT: "Очень хорошая",
  GOOD: "Хорошая",
  FAIR: "Слабая",
  POOR: "Низкая",
};

// Outlier detection
export const OUTLIER_DETECTION = {
  IQR_MULTIPLIER: 1.5, // Standard IQR multiplier for outlier detection
};

// Forecast defaults
export const FORECAST_DEFAULTS = {
  HORIZON: 12,         // Default forecast horizon in months
  ALPHA: 0.3,          // Holt-Winters level smoothing
  BETA: 0.2,           // Holt-Winters trend smoothing
  GAMMA: 0.4,          // Holt-Winters seasonal smoothing
};

// Trend segmentation
export const TREND_SEGMENTATION = {
  MIN_SEGMENT_LENGTH: 3,      // Minimum data points for a segment
  INITIAL_WINDOW: 4,          // Initial window for direction detection
  DIRECTION_THRESHOLD: 1,     // Threshold for direction change (%)
};
