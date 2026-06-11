import { createContext, useContext } from "react";
import { useDatasets } from "./hooks/useDatasets";

const DatasetsContext = createContext(null);

export function DatasetsProvider({ children }) {
  const value = useDatasets();

  return (
    <DatasetsContext.Provider value={value}>
      {children}
    </DatasetsContext.Provider>
  );
}

export function useDatasetsContext() {
  return useContext(DatasetsContext);
}