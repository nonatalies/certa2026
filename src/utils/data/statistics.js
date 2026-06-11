export function getStats(values) {
  if (!values || values.length === 0) {
    return { avg: null, median: null, min: null, max: null };
  }

  const sorted = [...values].sort((a, b) => a - b);

  const sum = values.reduce((acc, v) => acc + v, 0);
  const avg = sum / values.length;

  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];

  return {
    avg,
    median,
    min: sorted[0],
    max: sorted[sorted.length - 1],
  };
}

export function getIQRBounds(values, iqrMultiplier = 1.5) {
  if (!values || values.length === 0) {
    return null;
  }

  const sorted = [...values].sort((a, b) => a - b);
  const q1 = sorted[Math.floor(sorted.length * 0.25)];
  const q3 = sorted[Math.floor(sorted.length * 0.75)];
  const iqr = q3 - q1;

  return {
    min: q1 - iqrMultiplier * iqr,
    max: q3 + iqrMultiplier * iqr,
    q1,
    q3,
    iqr,
  };
}
