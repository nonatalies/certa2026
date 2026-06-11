import { useMemo } from "react";
import Card from "../../../components/ui/Card.jsx";
import { getBounds } from "../../../utils/data/outliers.js";
import { MONTHS } from "../../../utils/constants/months.js";

export default function DataTable({ data }) {
  if (!data?.length) return null;
  const visibleData = data.filter(r => !r._excluded);

  const { siBounds, soBounds } = useMemo(() => {
    return {
      siBounds: getBounds(visibleData.map((r) => r.SI)),
      soBounds: getBounds(visibleData.map((r) => r.SO)),
    };
  }, [visibleData]);

  const isOutlier = (v, b) => v < b.min || v > b.max;

  return (
    <Card>
      <div className="data-table-container">
        <table className="md-table">
          <thead>
          <tr>
            <th>Месяц</th>
            <th>SI</th>
            <th>SO</th>
          </tr>
          </thead>

          <tbody>
          {visibleData.map((row, i) => {
            const siOut = isOutlier(row.SI, siBounds);
            const soOut = isOutlier(row.SO, soBounds);

            return (
              <tr key={i}>
                <td>{MONTHS[row.month - 1] ?? row.month}</td>

                <td className={siOut ? "data-table__cell--outlier" : ""}>
                  <span className="data-table__cell-content">{row.SI}</span>
                </td>

                <td className={soOut ? "data-table__cell--outlier" : ""}>
                  <span className="data-table__cell-content">{row.SO}</span>
                </td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}