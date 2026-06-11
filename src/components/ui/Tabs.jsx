export default function Tabs({ tabs, activeTab, onTabChange, className = "" }) {
  return (
    <div className={`md-tabs md-tabs--primary ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={`md-tab ${activeTab === tab.key ? "md-tab--active" : ""}`}
          onClick={() => onTabChange(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
