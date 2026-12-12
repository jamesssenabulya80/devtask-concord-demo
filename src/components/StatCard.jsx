function StatCard({ label, value, helper, icon: Icon, tone = 'primary' }) {
  return (
    <article className={`stat-card tone-${tone}`}>
      <div className="stat-card-header">
        <span className="stat-label">{label}</span>
        {Icon && (
          <span className={`stat-icon tone-${tone}`} aria-hidden="true">
            <Icon size={18} />
          </span>
        )}
      </div>

      <div className="stat-value">{value}</div>

      {helper && <p className="stat-helper">{helper}</p>}
    </article>
  );
}

export default StatCard;
