import { TREND_THRESHOLDS, TREND_SEGMENTATION } from '../constants/constants.js';

export function linearRegression(values) {
  const points = values
    .map((y, x) => ({ x, y }))
    .filter((p) => p.y != null);

  const n = points.length;

  if (n < 2) {
    return null;
  }

  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0);
  const sumXX = points.reduce((s, p) => s + p.x * p.x, 0);

  const slope =
    (n * sumXY - sumX * sumY) /
    (n * sumXX - sumX * sumX);

  return slope;
}

export function formatMonth(row) {
  if (!row) {
    return null;
  }
  return `${String(row.month).padStart(2, "0")}.${row.year}`;
}

export function calcPercentPerMonth(rows) {
  const values = rows.map((r) => r.trend);

  const slope = linearRegression(values);

  if (slope == null) {
    return 0;
  }

  const avg =
    values.reduce((a, b) => a + b, 0) / values.length;

  return (slope / avg) * 100;
}

export function trendLabel(percent) {
  const abs = Math.abs(percent);

  if (abs < TREND_THRESHOLDS.FLAT) {
    return "боковое движение";
  }

  if (percent > TREND_THRESHOLDS.ACCELERATED) {
    return "ускоренный рост";
  }

  if (percent > 0) {
    return "рост";
  }

  if (percent < -TREND_THRESHOLDS.ACCELERATED) {
    return "резкое снижение";
  }

  return "снижение";
}

export function buildSegmentText(rows) {
  const percent = calcPercentPerMonth(rows);

  const label = trendLabel(percent);

  if (label === "боковое движение") {
    return `${formatMonth(rows[0])} → ${formatMonth(
      rows[rows.length - 1]
    )}: ${label}`;
  }

  return `${formatMonth(rows[0])} → ${formatMonth(
    rows[rows.length - 1]
  )}: ${label} (${percent >= 0 ? "+" : ""}${percent.toFixed(
    2
  )}% в месяц)`;
}

export function directionType(percent) {
  if (percent > TREND_SEGMENTATION.DIRECTION_THRESHOLD) {
    return "up";
  }

  if (percent < -TREND_SEGMENTATION.DIRECTION_THRESHOLD) {
    return "down";
  }

  return "flat";
}

export function splitIntoSegments(trendData) {
  if (trendData.length < TREND_SEGMENTATION.MIN_SEGMENT_LENGTH * 2) {
    return [trendData];
  }

  const segments = [];

  let start = 0;

  let prevDirection = directionType(
    calcPercentPerMonth(trendData.slice(0, TREND_SEGMENTATION.INITIAL_WINDOW))
  );

  for (let i = TREND_SEGMENTATION.INITIAL_WINDOW; i < trendData.length; i++) {
    const currentSegment =
      trendData.slice(start, i + 1);

    const percent =
      calcPercentPerMonth(currentSegment);

    const currentDirection =
      directionType(percent);

    if (
      currentDirection !== prevDirection &&
      currentDirection !== "flat"
    ) {
      const segment =
        trendData.slice(start, i);

      if (segment.length >= TREND_SEGMENTATION.MIN_SEGMENT_LENGTH) {
        segments.push(segment);
      }

      start = i - 1;
      prevDirection = currentDirection;
    }
  }

  const last = trendData.slice(start);

  if (last.length >= TREND_SEGMENTATION.MIN_SEGMENT_LENGTH) {
    segments.push(last);
  }

  return segments;
}

export function buildInterpretation(trendData) {
  const overallPercent =
    calcPercentPerMonth(trendData);

  const overallLabel =
    trendLabel(overallPercent);

  const segments =
    splitIntoSegments(trendData);

  return {
    overall:
      overallLabel === "боковое движение"
        ? `${overallLabel}`
        : `${overallLabel} (${
          overallPercent >= 0 ? "+" : ""
        }${overallPercent.toFixed(
          2
        )}% в месяц)`,

    segments: segments.map(buildSegmentText),
  };
}
