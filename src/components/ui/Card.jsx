export default function Card({
                               children,
                               title,
                               actions,
                               className = "",
                             }) {
  return (
    <div className={`md-card ${className}`}>
      {title && (
        <div className="md-card__header">
          <h3 className="md-card__title md-typescale-title-large">{title}</h3>

          {actions && (
            <div className="md-card__actions">
              {actions}
            </div>
          )}
        </div>
      )}

      <div className="md-card__content">
        {children}
      </div>
    </div>
  );
}