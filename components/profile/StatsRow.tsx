'use client';
import { ProfileData } from '@/types/github';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';

function fmtCompact(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

interface Props { data: ProfileData; }

export function StatsRow({ data }: Props) {
  const stats = [
    {
      icon: '⚡', iconBg: 'rgba(61,214,245,0.10)', iconColor: 'var(--accent-cyan)',
      value: data.commitCount, label: 'Total commits',
      delta: `${data.currentStreak}d current streak`, deltaColor: 'var(--accent-cyan)',
      format: (n: number) => fmtCompact(n),
    },
    {
      icon: '📦', iconBg: 'rgba(88,230,168,0.10)', iconColor: 'var(--accent-green)',
      value: data.user.public_repos, label: 'Public repos',
      delta: `${data.repos.filter(r => !r.fork).length} original`, deltaColor: 'var(--accent-green)',
      format: (n: number) => String(n),
    },
    {
      icon: '⭐', iconBg: 'rgba(247,201,72,0.10)', iconColor: 'var(--accent-amber)',
      value: data.totalStars, label: 'Stars earned',
      delta: `${fmtCompact(data.totalForks)} total forks`, deltaColor: 'var(--accent-amber)',
      format: (n: number) => fmtCompact(n),
    },
    {
      icon: '🔥', iconBg: 'rgba(167,139,250,0.10)', iconColor: 'var(--accent-violet)',
      value: data.longestStreak, label: 'Longest streak',
      delta: `Most active: ${data.mostActiveDay}`, deltaColor: 'var(--accent-violet)',
      format: (n: number) => `${n}d`,
    },
  ];

  return (
    <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
      {stats.map((s, i) => (
        <div key={s.label} className={`fade-up-${i + 1}`} style={{
          background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
          borderRadius: 14, padding: '20px 18px', transition: 'border-color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-hover)'}
        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'}
        >
          <div style={{
            width: 36, height: 36, borderRadius: 9,
            background: s.iconBg, color: s.iconColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, marginBottom: 14,
          }}>{s.icon}</div>
          <div className="mono" style={{ fontSize: 24, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1, marginBottom: 5 }}>
            <AnimatedNumber value={s.value} format={s.format} duration={900} />
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.5px' }}>{s.label}</div>
          <div className="mono" style={{ fontSize: 11, color: s.deltaColor, marginTop: 7 }}>{s.delta}</div>
        </div>
      ))}
    </div>
  );
}
