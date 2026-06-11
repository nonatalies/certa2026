import ChartView from "./ChartView.jsx";
import DataTable from "./DataTable.jsx";
import OutliersPanel from "./OutliersPanel.jsx";
import { detectOutliers } from "../../../utils/data/outliers.js";

export default function YearSection({
                                      year,
                                      data,
                                      history,
                                      onExclude,
                                      onSmooth,
                                      onUndo,
                                    }) {
  if (!data?.length) return null;

  const outliers = detectOutliers(data.filter(r => !r._excluded));

  return (
    <div className="year-section">
      {/* Выбросы на всю ширину сверху */}
      {(outliers.length > 0 || history.length > 0) && (
        <div className="year-section__outliers">
          <OutliersPanel
            outliers={outliers}
            history={history}
            onExclude={(o) => onExclude(year, o)}
            onSmooth={(o) => onSmooth(year, o)}
            onUndo={() => onUndo()}
          />
        </div>
      )}

      {/* Таблица и График рядом */}
      <div className="year-section__grid">
        <div className="year-section__table">
          <DataTable data={data} outliers={outliers}/>
        </div>

        <div className="year-section__chart">
          <ChartView data={data} />
        </div>
      </div>
    </div>
  );
}