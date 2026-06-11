import Papa from "papaparse";

export const parseCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => resolve(result.data),
      error: reject,
    });
  });
};

export const normalizeData = (rows) => {
  return rows
    .filter(
      (r) =>
        r["Month"] &&
        r["SI"] !== undefined &&
        r["SO"] !== undefined
    )
    .map((r) => ({
      month: Number(r["Month"]),
      SI: Number(r["SI"]),
      SO: Number(r["SO"]),
    }))
    .sort((a, b) => a.month - b.month);
};
