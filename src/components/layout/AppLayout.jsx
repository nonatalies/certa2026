import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}