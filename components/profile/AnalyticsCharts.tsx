'use client';
import { DayOfWeekStat, MonthlyActivity, RepoGrowth } from '@/types/github';
import { useState } from 'react';
import { useTheme } from '@/lib/theme';

function Bar({ value, max, highlight, label }: {
  value: number; max: number; highlight: boolean; label: string;
}) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flex: 1 }}>
      <span className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>{value}</span>
      <div style={{
        width: '80%', background: 'var(--bg-elevated)', borderRadius: 4,
        height: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        overflow: 'hidden',
      }}>
        <div style={{
          height: `${pct}%`,
          background: highlight ? 'var(--accent-green)' : 'var(--accent-cyan)',
          borderRadius: 4, transition: 'height 0.8s ease',
          minHeight: value > 0 ? 3 : 0,
          opacity: highlight ? 1 : 0.6,
        }} />
      </div>
      <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>{label}</span>
    </div>
  );
}

// Sparkline using plain SVG — no CSS var() in gradient IDs (broken in SVG context)
function Sparkline({ data, colorDark, colorLight, height = 72 }: {
  data: number[]; colorDark: string; colorLight: string; height?: number;
}) {
  const { theme } = useTheme();
  const color = theme === 'light' ? colorLight : colorDark;
  if (data.length < 2) return null;

  const max = Math.max(...data, 1);
  const W = 400; const H = height;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * W},${H - (v / max) * (H - 6) - 3}`)
    .join(' ');
  const area = `0,${H} ${pts} ${W},${H}`;
  const gradId = `sparkgrad-${colorDark.replace(/[^a-z0-9]/gi, '')}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gradId})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Tab = 'weekday' | 'monthly' | 'growth';

interface Props {
  dayOfWeek: DayOfWeekStat[];
  monthly: MonthlyActivity[];
  repoGrowth: RepoGrowth[];
}

export function AnalyticsCharts({ dayOfWeek, monthly, repoGrowth }: Props) {
  const [tab, setTab] = useState<Tab>('weekday');

  const maxDay     = Math.max(...dayOfWeek.map(d => d.count), 1);
  const maxCommits = Math.max(...monthly.map(m => m.commits), 1);
  const peakDay    = dayOfWeek.reduce((a, b) => a.count >= b.count ? a : b, dayOfWeek[0]);

  const TABS: { key: Tab; label: string }[] = [
    { key: 'weekday', label: '📅 By weekday' },
    { key: 'monthly', label: '📈 Monthly' },
    { key: 'growth',  label: '🚀 Growth' },
  ];

  return (
    <div style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      {/* Tab bar */}
      <div style={{ display: 'flex', borderBottom: '0.5px solid var(--border)', padding: '0 20px' }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '13px 14px', fontSize: 12, fontWeight: 500,
            color: tab === t.key ? 'var(--accent-green)' : 'var(--text-muted)',
            borderBottom: `2px solid ${tab === t.key ? 'var(--accent-green)' : 'transparent'}`,
            marginBottom: -1, transition: 'color 0.15s',
            fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: '20px 22px' }}>

        {/* WEEKDAY */}
        {tab === 'weekday' && (
          <div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Activity by day of week (last 100 public events)
            </p>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end' }}>
              {dayOfWeek.map(d => (
                <Bar key={d.day} value={d.count} max={maxDay}
                  highlight={d.count === maxDay} label={d.short} />
              ))}
            </div>
            {peakDay && (
              <p style={{ marginTop: 14, fontSize: 12, color: 'var(--text-muted)' }}>
                Most active on{' '}
                <span className="mono" style={{ color: 'var(--accent-green)' }}>{peakDay.day}</span>
              </p>
            )}
          </div>
        )}

        {/* MONTHLY */}
        {tab === 'monthly' && (
          <div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
              Commit activity over the last 12 months
            </p>
            <Sparkline
              data={monthly.map(m => m.commits)}
              colorDark="#58E6A8" colorLight="#10A060"
              height={80}
            />
            <div style={{ display: 'flex', gap: 2, marginTop: 8 }}>
              {monthly.map((m, i) => (
                <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                  <div style={{
                    height: 3, borderRadius: 2, marginBottom: 5,
                    background: m.commits > 0 ? 'var(--accent-green)' : 'var(--bg-elevated)',
                    opacity: m.commits > 0 ? Math.max(0.25, m.commits / maxCommits) : 1,
                  }} />
                  <span style={{ fontSize: 9, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace', display: 'block' }}>
                    {m.month.slice(0, 3)}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 24, marginTop: 18 }}>
              {[
                { label: 'Commits',     val: monthly.reduce((s, m) => s + m.commits, 0), color: 'var(--accent-green)'  },
                { label: 'PRs',         val: monthly.reduce((s, m) => s + m.prs,     0), color: 'var(--accent-cyan)'   },
                { label: 'Stars given', val: monthly.reduce((s, m) => s + m.stars,   0), color: 'var(--accent-amber)'  },
              ].map(s => (
                <div key={s.label}>
                  <div className="mono" style={{ fontSize: 20, fontWeight: 500, color: s.color, lineHeight: 1, marginBottom: 4 }}>
                    {s.val}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REPO GROWTH */}
        {tab === 'growth' && (
          <div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
              Repositories created per year — cumulative growth
            </p>
            {repoGrowth.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '28px 0', fontSize: 13 }}>
                No data available
              </div>
            ) : (
              <>
                <Sparkline
                  data={repoGrowth.map(r => r.cumulative)}
                  colorDark="#A78BFA" colorLight="#7C3AED"
                  height={72}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 16 }}>
                  {repoGrowth.map((r, i) => {
                    const maxCum = repoGrowth[repoGrowth.length - 1]?.cumulative ?? 1;
                    const isLatest = i === repoGrowth.length - 1;
                    return (
                      <div key={r.year} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)', width: 36, flexShrink: 0 }}>
                          {r.year}
                        </span>
                        <div style={{ flex: 1, height: 6, background: 'var(--bg-elevated)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', borderRadius: 3,
                            width: `${(r.cumulative / maxCum) * 100}%`,
                            background: 'var(--accent-violet)',
                            opacity: isLatest ? 1 : 0.35 + (i / repoGrowth.length) * 0.5,
                            transition: 'width 0.8s ease',
                          }} />
                        </div>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', width: 24, textAlign: 'right' }}>
                          +{r.count}
                        </span>
                        <span className="mono" style={{ fontSize: 10, color: 'var(--text-faint)', width: 44, textAlign: 'right' }}>
                          ={r.cumulative}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
