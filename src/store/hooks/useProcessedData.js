import { useDatasetsContext } from '../DatasetsContext.jsx';

export function useProcessedData() {
  const { processed } = useDatasetsContext();
  return processed;
}
