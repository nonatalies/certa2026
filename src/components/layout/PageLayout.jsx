export default function PageLayout({ title, children, className = "" }) {
  return (
    <div className={`page-container ${className}`}>
      {title && <h3 className="page-header md-typescale-display-small">{title}</h3>}
      {children}
    </div>
  );
}
