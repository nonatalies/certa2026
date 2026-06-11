import { BrowserRouter } from "react-router-dom";
import AppRoutes from '../routes/AppRoutes.jsx';
import {DatasetsProvider} from '../store/DatasetsContext.jsx';

export default function App() {
  return (
    <DatasetsProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </DatasetsProvider>
  );
}