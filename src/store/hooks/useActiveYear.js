import { useDatasetsContext } from '../DatasetsContext.jsx';

export function useActiveYear() {
  const { activeYear, setActiveYear } = useDatasetsContext();
  return [activeYear, setActiveYear];
}
