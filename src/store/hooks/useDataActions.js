import { useDatasetsContext } from '../DatasetsContext.jsx';

export function useDataActions() {
  const { loadFile, exclude, smooth, undo } = useDatasetsContext();
  return { loadFile, exclude, smooth, undo };
}
