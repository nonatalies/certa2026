import Card from '../../../components/ui/Card.jsx';
import {MONTHS} from '../../../utils/constants/months.js';

export default function YearsDataTable({ data }) {
  if (!data) return null;

  // собираем все года в один массив
  const allData = Object.entries(data).flatMap(([year, rows]) =>
    rows.map((row) => ({
      ...row,
      year,
    }))
  );

  // можно скрытые строки убрать
  const visibleData = allData.filter(r => !r._excluded);

  if (!visibleData.length) return null;

  return (
    <Card>
      <div className="data-table-container">
        <table className="md-table">
          <thead>
          <tr>
            <th>Год</th>
            <th>Месяц</th>
            <th>SI</th>
          </tr>
          </thead>

          <tbody>
          {visibleData.map((row, i) => (
            <tr key={i}>
              <td>{row.year}</td>
              <td>{MONTHS[row.month - 1] ?? row.month}</td>
              <td>
                <span className="data-table__cell-content">{row.SI}</span>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}