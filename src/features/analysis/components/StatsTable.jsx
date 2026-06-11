import Card from '../../../components/ui/Card.jsx';
import { getStats } from '../../../utils/data/statistics.js';

export default function StatsTable({ data }) {
  if (!data) return null;

  const stats = Object.entries(data).map(([year, rows]) => {
    const visible = rows.filter(r => !r._excluded);
    const siValues = visible.map(r => r.SI).filter(v => v != null);

    return {
      year,
      ...getStats(siValues),
    };
  });

  if (!stats.length) return null;

  return (
    <Card>
      <div className="data-table-container">
        <table className="md-table">
          <thead>
          <tr>
            <th>Год</th>
            <th>Среднее</th>
            <th>Медианное</th>
            <th>Минимальное</th>
            <th>Максимальное</th>
          </tr>
          </thead>

          <tbody>
          {stats.map((row) => (
            <tr key={row.year}>
              <td>{row.year}</td>
              <td>{row.avg?.toFixed(2)}</td>
              <td>{row.median?.toFixed(2)}</td>
              <td>{row.min}</td>
              <td>{row.max}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}