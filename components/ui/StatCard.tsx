interface StatCardProps {
  icon: string;
  iconBg: string;
  iconColor: string;
  value: string;
  label: string;
  delta?: string;
  deltaColor?: string;
  className?: string;
}

export function StatCard({ icon, iconBg, iconColor, value, label, delta, deltaColor = 'var(--accent-green)', className = '' }: StatCardProps) {
  return (
    <div className={`fade-up ${className}`} style={{
      background: 'var(--bg-surface)',
      border: '0.5px solid var(--border)',
      borderRadius: '14px',
      padding: '20px 18px',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 9,
        background: iconBg, color: iconColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, marginBottom: 14,
      }}>
        {icon}
      </div>
      <div className="mono" style={{ fontSize: 24, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1, marginBottom: 5 }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.5px' }}>{label}</div>
      {delta && (
        <div className="mono" style={{ fontSize: 11, color: deltaColor, marginTop: 7 }}>{delta}</div>
      )}
    </div>
  );
}
