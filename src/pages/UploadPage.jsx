import UploadSection from "../features/upload/components/UploadSection.jsx";
import YearSection from "../features/upload/components/YearSection.jsx";
import {useMemo} from 'react';
import PageLayout from "../components/layout/PageLayout.jsx";
import Tabs from "../components/ui/Tabs.jsx";
import {useDatasetsContext} from '../store/DatasetsContext.jsx';
import {useActiveYear} from '../store/hooks/useActiveYear.js';
import {useDataActions} from '../store/hooks/useDataActions.js';
import {useProcessedData} from '../store/hooks/useProcessedData.js';

export default function UploadPage() {
  const [activeYear, setActiveYear] = useActiveYear();
  const { datasets, history } = useDatasetsContext();
  const processed = useProcessedData();
  const { loadFile, exclude, smooth, undo } = useDataActions();

  const yearTabs = useMemo(() => {
    return Object.keys(processed).map((year) => ({
      key: year,
      label: year,
    }));
  }, [processed]);

  return (
    <PageLayout title="Загрузка данных">
      <UploadSection datasets={datasets} onLoad={loadFile}/>

      <Tabs
        tabs={yearTabs}
        activeTab={activeYear}
        onTabChange={setActiveYear}
      />

      <YearSection
        key={activeYear}
        year={activeYear}
        data={processed[activeYear]}
        history={history}
        onExclude={exclude}
        onSmooth={smooth}
        onUndo={undo}
      />
    </PageLayout>
  );
}