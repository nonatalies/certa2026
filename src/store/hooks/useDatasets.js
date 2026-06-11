import {useCallback, useMemo, useState} from "react";
import {parseCSV, normalizeData} from "../../utils/data/parseFile";

function isMonthInEventPeriod(year, month, event) {
  if (event.year !== undefined && event.year !== null) {
    if (event.year !== year) return false;
  }

  if (!event.endMonth || event.endMonth === event.month) {
    return event.month === month;
  }

  return month >= event.month && month <= event.endMonth;
}

export function useDatasets() {
  const [datasets, setDatasets] = useState({});
  const [processed, setProcessed] = useState({});
  const [history, setHistory] = useState([]);
  const [seasonality, setSeasonality] = useState(Array(12).fill(null));
  const [events, setEvents] = useState([]);
  const [futureEvents, setFutureEvents] = useState([]);
  const [activeYear, setActiveYear] = useState(null);

  const loadFile = async (file, year) => {
    const rows = await parseCSV(file);
    const data = normalizeData(rows);
    setDatasets((prev) => ({...prev, [year]: data}));
    setProcessed((prev) => ({...prev, [year]: data}));
    setActiveYear(String(year));
  };

  const exclude = (year, o) => {
    setHistory((h) => [
      ...h,
      {
        year,
        data: processed[year].map(row => ({ ...row }))
      }
    ]);

    const updated = processed[year].map(row => ({ ...row }));

    const item = updated.find((it) => it.month === o.month);
    if (item) {
      item._excluded = true;
    }

    setProcessed((prev) => ({
      ...prev,
      [year]: updated
    }));
  };

  const smooth = (year, o) => {
    setHistory((h) => [
      ...h,
      {
        year,
        data: processed[year].map(row => ({ ...row }))
      }
    ]);

    const updated = processed[year].map(row => ({ ...row }));

    const item = updated.find((it) => it.month === o.month);
    if (item) {
      item[o.type] = o.normal;
    }

    setProcessed((prev) => ({
      ...prev,
      [year]: updated
    }));
  };

  const undo = () => {
    const last = history.pop();
    if (!last) return;
    setProcessed((prev) => ({...prev, [last.year]: last.data}));
  };

  const trendSeries = useMemo(() => {
    if (!processed) return [];

    const allData = Object.entries(processed)
      .flatMap(([year, rows]) =>
        rows.map((row) => ({
          ...row,
          year: Number(year),
        }))
      )
      .filter((r) => !r._excluded && r.SI != null)
      .sort((a, b) => a.year - b.year || a.month - b.month);

    const baseSeries = allData.map((row) => {
      const eventsToRemove = events.filter(
        (e) =>
          (e.type === 'promo' || (e.type === 'competitor' && e.ongoing === false)) &&
          isMonthInEventPeriod(row.year, row.month, e)
      );

      let cleanSI = row.SI;
      eventsToRemove.forEach((event) => {
        cleanSI = cleanSI / (1 + event.impact / 100);
      });

      return {
        ...row,
        cleanSI,
      };
    });

    return baseSeries.map((row, i, arr) => {
      const prev = arr[i - 1]?.cleanSI;
      const curr = row.cleanSI;
      const next = arr[i + 1]?.cleanSI;

      return {
        ...row,
        trend:
          prev == null || next == null
            ? null
            : (prev + curr + next) / 3,
      };
    });
  }, [processed, events]);

  const addEvent = (event) => {
    setEvents((prev) => [
      ...prev,
      { id: crypto.randomUUID(), ...event },
    ]);
  };

  const removeEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const addFutureEvent = (event) => {
    setFutureEvents((prev) => [
      ...prev,
      { id: crypto.randomUUID(), ...event },
    ]);
  };

  const removeFutureEvent = (id) => {
    setFutureEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const calculatedSeasonality = useMemo(() => {
    if (!trendSeries?.length) return [];

    const detrendedData = trendSeries
      .filter(r => r.trend != null && r.cleanSI != null)
      .map(row => ({
        month: row.month,
        detrended: row.cleanSI / row.trend
      }));

    if (!detrendedData.length) return [];

    const monthGroups = {};
    detrendedData.forEach((row) => {
      if (!monthGroups[row.month]) {
        monthGroups[row.month] = [];
      }
      monthGroups[row.month].push(row.detrended);
    });

    const monthAvg = Object.entries(monthGroups).map(
      ([month, values]) => ({
        month: Number(month),
        avg:
          values.reduce((sum, v) => sum + v, 0) /
          values.length,
      })
    );

    const globalAvg =
      detrendedData.reduce(
        (s, r) => s + r.detrended,
        0
      ) / detrendedData.length;

    return monthAvg
      .sort((a, b) => a.month - b.month)
      .map((m) => ({
        month: m.month,
        value: Number(
          (m.avg / globalAvg).toFixed(2)
        ),
      }));
  }, [trendSeries]);

  const finalSeasonality = useMemo(() => {
    if (!calculatedSeasonality?.length) return [];

    return calculatedSeasonality.map((calc, i) => {
      const override = seasonality[i];

      if (override != null) {
        return {
          ...calc,
          value: override,
          isManual: true,
        };
      }

      return {
        ...calc,
        value: calc.value,
        isManual: false,
      };
    });
  }, [calculatedSeasonality, seasonality]);

  const holtWintersForecast = useCallback(
    ({
       horizon = 3,
       alpha = 0.3,
       beta = 0.2,
       gamma = 0.4,
     }) => {
      const seasonLength = 12;

      if (
        !trendSeries?.length ||
        !finalSeasonality?.length ||
        finalSeasonality.length !== 12
      ) {
        return { forecast: [], fittedValues: [], history: [] };
      }

      const history = [...trendSeries]
        .sort(
          (a, b) =>
            a.year - b.year ||
            a.month - b.month
        )
        .map((r) => ({
          ...r,
          value: r.cleanSI ?? r.SI,
        }));

      if (history.length < seasonLength * 2) {
        return { forecast: [], fittedValues: [], history: [] };
      }

      const calculateErrorStdDev = (fitted, actual) => {
        const errors = fitted.map((f, i) => actual[i] - f).filter(e => !isNaN(e));
        const mean = errors.reduce((s, e) => s + e, 0) / errors.length;
        const variance = errors.reduce((s, e) => s + Math.pow(e - mean, 2), 0) / errors.length;
        return Math.sqrt(variance);
      };

      let season = finalSeasonality.map(
        (s) => s.value
      );

      let level = history
        .slice(0, seasonLength)
        .reduce((sum, h) => sum + h.value / season[h.month - 1], 0) / seasonLength;

      let trend = 0;

      for (let i = 0; i < seasonLength; i++) {
        const month1 = history[i].month - 1;
        const month2 = history[i + seasonLength].month - 1;
        const deseasonal1 = history[i].value / season[month1];
        const deseasonal2 = history[i + seasonLength].value / season[month2];
        trend += (deseasonal2 - deseasonal1) / seasonLength;
      }

      trend = trend / seasonLength;

      const fittedValues = [];

      for (let i = 0; i < history.length; i++) {
        const value = history[i].value;

        const seasonIndex = history[i].month - 1;

        const oldLevel = level;
        const oldTrend = trend;
        const oldSeason = season[seasonIndex];

        level =
          alpha * (value / oldSeason) +
          (1 - alpha) * (oldLevel + oldTrend);

        trend =
          beta * (level - oldLevel) +
          (1 - beta) * oldTrend;

        if (
          !finalSeasonality[seasonIndex]
            ?.isManual
        ) {
          season[seasonIndex] =
            gamma * (value / level) +
            (1 - gamma) *
            oldSeason;
        }

        const fitted = (level + trend) * season[seasonIndex];
        fittedValues.push(fitted);
      }

      const actualValues = history.map(h => h.value);
      const errorStdDev = calculateErrorStdDev(fittedValues, actualValues);

      const lastPoint = history.at(-1);

      const forecast = [];

      for (let t = 1; t <= horizon; t++) {
        const date = new Date(
          lastPoint.year,
          lastPoint.month - 1 + t,
          1
        );

        const forecastYear = date.getFullYear();
        const forecastMonth = date.getMonth() + 1;

        const seasonIndex = forecastMonth - 1;

        const phi = 0.98;

        const dampedTrend = trend * phi * (1 - Math.pow(phi, t)) / (1 - phi);

        const baseValue =
          (level + dampedTrend) *
          season[seasonIndex];

        const effectiveLevel = level + dampedTrend;

        const futurePromoEvents = futureEvents.filter(
          (e) =>
            e.type === 'promo' &&
            isMonthInEventPeriod(forecastYear, forecastMonth, e)
        );

        const futureCompetitorEvents = futureEvents.filter(
          (e) =>
            e.type === 'competitor' &&
            e.ongoing === false &&
            isMonthInEventPeriod(forecastYear, forecastMonth, e)
        );

        let adjustedValue = baseValue;

        futurePromoEvents.forEach((promo) => {
          adjustedValue = adjustedValue * (1 + promo.impact / 100);
        });

        futureCompetitorEvents.forEach((competitor) => {
          adjustedValue = adjustedValue * (1 + competitor.impact / 100);
        });

        const margin = 1.96 * errorStdDev * Math.sqrt(t);

        forecast.push({
          year: forecastYear,
          month: forecastMonth,

          value: Number(adjustedValue.toFixed(2)),

          upperBound: Number((adjustedValue + margin).toFixed(2)),
          lowerBound: Number(Math.max(0, adjustedValue - margin).toFixed(2)),

          level: Number(effectiveLevel.toFixed(2)),

          trend: Number(
            dampedTrend.toFixed(2)
          ),

          seasonality: Number(
            season[seasonIndex].toFixed(2)
          ),

          horizon: t,

          promoImpact: futurePromoEvents.reduce((sum, e) => sum + e.impact, 0),
          competitorImpact: futureCompetitorEvents.reduce((sum, e) => sum + e.impact, 0),
          promoCount: futurePromoEvents.length,
          competitorCount: futureCompetitorEvents.length,
        });
      }

      return {
        forecast,
        fittedValues,
        history
      };
    },
    [trendSeries, finalSeasonality, futureEvents]
  );

  const metrics = useMemo(() => {
    if (!trendSeries?.length) return null;

    const result = holtWintersForecast({});

    if (!result.fittedValues?.length || !result.history?.length) return null;

    const dataPoints = result.history.map((historyPoint, index) => {
      const actual = historyPoint.value;
      const predicted = result.fittedValues[index];
      return { actual, predicted };
    }).filter(point =>
      point.actual != null &&
      point.predicted != null &&
      Math.abs(point.actual) >= 1
    );

    if (!dataPoints.length) return null;

    const mapeErrors = dataPoints.map(point =>
      Math.abs((point.actual - point.predicted) / point.actual) * 100
    );
    const mape = mapeErrors.reduce((s, v) => s + v, 0) / mapeErrors.length;

    const squaredErrors = dataPoints.map(point =>
      Math.pow(point.actual - point.predicted, 2)
    );
    const mse = squaredErrors.reduce((s, v) => s + v, 0) / squaredErrors.length;
    const rmse = Math.sqrt(mse);

    const actualMean = dataPoints.reduce((sum, p) => sum + p.actual, 0) / dataPoints.length;
    const totalSS = dataPoints.reduce((sum, p) =>
      sum + Math.pow(p.actual - actualMean, 2), 0
    );
    const residualSS = squaredErrors.reduce((s, v) => s + v, 0);
    const r2 = 1 - (residualSS / totalSS);

    return {
      mape: Number(mape.toFixed(2)),
      rmse: Number(rmse.toFixed(2)),
      r2: Number(r2.toFixed(4))
    };
  }, [trendSeries, holtWintersForecast]);

  return {
    datasets,
    processed,
    history,
    loadFile,
    exclude,
    smooth,
    undo,
    trendSeries,
    seasonality,
    setSeasonality,
    calculatedSeasonality,
    finalSeasonality,
    events,
    addEvent,
    removeEvent,
    futureEvents,
    addFutureEvent,
    removeFutureEvent,
    holtWintersForecast,
    metrics,
    mape: metrics?.mape || null,
    activeYear,
    setActiveYear,
  };
}