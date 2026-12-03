export default function StatCard({ label, value, icon: Icon, tone = 'indigo' }) {
  return (
    <div className='stat-card'>
      {Icon && (
        <div className={`stat-icon ${tone}`} aria-hidden='true'>
          <Icon size={20} />
        </div>
      )}
      <div>
        <div className='stat-value'>{value}</div>
        <div className='stat-label'>{label}</div>
      </div>
    </div>
  );
}
