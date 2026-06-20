'use client';
import { DevScore } from '@/types/github';

const GRADE_COLOR: Record<string, string> = {
  S: 'var(--accent-amber)', 'A+': 'var(--accent-green)', A: 'var(--accent-green)',
  'B+': 'var(--accent-cyan)', B: 'var(--accent-cyan)',
  C: 'var(--accent-violet)', D: 'var(--accent-coral)',
};

const METRICS = [
  { key: 'consistency', label: 'Consistency', color: 'var(--accent-green)' },
  { key: 'impact',      label: 'Impact',      color: 'var(--accent-cyan)'  },
  { key: 'diversity',   label: 'Diversity',   color: 'var(--accent-violet)'},
  { key: 'community',   label: 'Community',   color: 'var(--accent-amber)' },
  { key: 'activity',    label: 'Activity',    color: 'var(--accent-coral)' },
] as const;

const CIRCUMFERENCE = 2 * Math.PI * 38;

interface Props { score: DevScore; }

export function DevScoreCard({ score }: Props) {
  const gradeColor = GRADE_COLOR[score.grade] ?? 'var(--accent-green)';
  const offset = CIRCUMFERENCE - (score.total / 100) * CIRCUMFERENCE;

  return (
    <div style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 14, padding: 20 }}>
      {/* ring */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ position: 'relative', width: 96, height: 96, margin: '0 auto 12px' }}>
          <svg width={96} height={96} viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="38" fill="none" stroke="var(--bg-elevated)" strokeWidth="7" />
            <circle cx="48" cy="48" r="38" fill="none"
              stroke={gradeColor} strokeWidth="7"
              strokeDasharray={CIRCUMFERENCE} strokeDashoffset={offset}
              strokeLinecap="round" transform="rotate(-90 48 48)"
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span className="mono" style={{ fontSize: 22, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1 }}>
              {score.total}
            </span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>/100</span>
          </div>
        </div>

        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: 10 }}>
          Developer Score
        </div>
        <span style={{
          display: 'inline-block',
          background: 'var(--bg-elevated)',
          border: `0.5px solid var(--border-hover)`,
          color: gradeColor,
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 13, fontWeight: 600,
          padding: '5px 20px', borderRadius: 20,
        }}>
          Grade {score.grade}
        </span>
      </div>

      {/* metric bars */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11, marginTop: 18 }}>
        {METRICS.map(({ key, label, color }) => {
          const val = score[key];
          return (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{label}</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{val}%</span>
              </div>
              <div style={{ height: 4, background: 'var(--bg-elevated)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${val}%`, background: color, borderRadius: 3, transition: 'width 1s ease' }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* score explanation */}
      <div style={{ marginTop: 16, padding: '10px 12px', background: 'var(--bg-elevated)', borderRadius: 10, fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.6 }}>
        Score based on commit consistency, repo impact, language diversity, community reach, and overall activity.
      </div>
    </div>
  );
}
