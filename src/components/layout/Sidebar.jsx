import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useDatasetsContext } from "../../store/DatasetsContext.jsx";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { datasets } = useDatasetsContext();
  const hasData = datasets && Object.keys(datasets).length > 0;
  const hasMultipleYears = datasets && Object.keys(datasets).length > 1;

  const handleToggle = () => {
    setCollapsed(!collapsed);
    setTimeout(() => {
      window.dispatchEvent(new Event('sidebar-toggle'));
    }, 300);
  };

  return (
    <aside className={`app-sidebar ${collapsed ? "app-sidebar--collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2 className="sidebar-logo">{collapsed ? "SI" : "SI прогноз"}</h2>
        <button
          className="sidebar-toggle"
          onClick={handleToggle}
          aria-label={collapsed ? "Развернуть" : "Свернуть"}
        >
          <span className="material-symbols-outlined">
            {collapsed ? "chevron_right" : "chevron_left"}
          </span>
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
          <span className="material-symbols-outlined nav-icon">upload_file</span>
          {!collapsed && <span className="nav-label">Данные</span>}
        </NavLink>

        {hasData && (
          <NavLink to="/analysis" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <span className="material-symbols-outlined nav-icon">query_stats</span>
            {!collapsed && <span className="nav-label">Аналитика</span>}
          </NavLink>
        )}

        {hasMultipleYears && (
          <NavLink to="/forecast" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <span className="material-symbols-outlined nav-icon">insights</span>
            {!collapsed && <span className="nav-label">Прогнозирование</span>}
          </NavLink>
        )}
      </nav>
    </aside>
  );
}