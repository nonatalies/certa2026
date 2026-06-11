export const CHART_COLORS = [
  "#CD4A8D",
  "#E96969",
  "#C8A647",
  "#ED65A6",
  "#FF9B9B",
  "#E5C160",
  "#FFB0CC",
];

export function getColor(index) {
  return CHART_COLORS[index % CHART_COLORS.length];
}
