'use client';
import { ContributionDay } from '@/types/github';
import { useState } from 'react';
import { useTheme } from '@/lib/theme';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS   = ['','Mon','','Wed','','Fri',''];

// Theme-aware level colors
const DARK_LEVELS  = ['#1C2033','#1A3D2E','#1F6644','#2A9C62','#58E6A8'];
const LIGHT_LEVELS = ['#EEF0F7','#C6F0DC','#84D9A8','#3DBB74','#10A060'];

interface Props { days: ContributionDay[]; totalCommits: number; }

export function ContributionGraph({ days, totalCommits }: Props) {
  const { theme } = useTheme();
  const LEVEL_COLORS = theme === 'light' ? LIGHT_LEVELS : DARK_LEVELS;

  const [tooltip, setTooltip] = useState<{ day: ContributionDay; x: number; y: number } | null>(null);

  const weeks: ContributionDay[][] = [];
  let week: ContributionDay[] = [];
  const first = days[0];
  const firstDate = first ? new Date(first.date) : new Date();
  const startPad = firstDate.getDay();
  for (let i = 0; i < startPad; i++) week.push({ date: '', count: 0, level: 0 });
  for (const day of days) {
    week.push(day);
    if (week.length === 7) { weeks.push(week); week = []; }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push({ date: '', count: 0, level: 0 });
    weeks.push(week);
  }

  const monthLabels: { label: string; col: number }[] = [];
  let lastMonth = -1;
  weeks.forEach((w, i) => {
    const d = w.find(x => x.date);
    if (d) {
      const m = new Date(d.date).getMonth();
      if (m !== lastMonth) { monthLabels.push({ label: MONTHS[m], col: i }); lastMonth = m; }
    }
  });

  const cellSize = 11; const gap = 2; const dayLabelW = 28;
  const totalW = dayLabelW + weeks.length * (cellSize + gap);
  const totalH = 32 + 7 * (cellSize + gap);

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>Contribution activity</span>
        <span className="mono" style={{ fontSize: 11, color: 'var(--accent-green)' }}>
          {totalCommits.toLocaleString()} contributions this year
        </span>
      </div>

      <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
        <svg width={totalW} height={totalH} style={{ display: 'block' }}>
          {monthLabels.map(({ label, col }) => (
            <text key={`${label}-${col}`}
              x={dayLabelW + col * (cellSize + gap)} y={12}
              fontSize={9} fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace"
            >{label}</text>
          ))}
          {DAYS.map((d, i) => d && (
            <text key={i} x={0} y={22 + i * (cellSize + gap) + cellSize * 0.8}
              fontSize={9} fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace"
            >{d}</text>
          ))}
          {weeks.map((w, ci) =>
            w.map((day, ri) => (
              <rect key={`${ci}-${ri}`}
                x={dayLabelW + ci * (cellSize + gap)}
                y={20 + ri * (cellSize + gap)}
                width={cellSize} height={cellSize} rx={2}
                fill={day.date ? LEVEL_COLORS[day.level] : 'transparent'}
                style={{ cursor: day.date ? 'pointer' : 'default' }}
                onMouseEnter={e => { if (day.date) setTooltip({ day, x: e.clientX, y: e.clientY }); }}
                onMouseLeave={() => setTooltip(null)}
              />
            ))
          )}
        </svg>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, justifyContent: 'flex-end' }}>
        <span className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>Less</span>
        {LEVEL_COLORS.map((c, i) => (
          <div key={i} style={{ width: 11, height: 11, borderRadius: 2, background: c }} />
        ))}
        <span className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>More</span>
      </div>

      {tooltip && (
        <div style={{
          position: 'fixed', left: tooltip.x + 12, top: tooltip.y - 40,
          background: 'var(--bg-elevated)', border: '0.5px solid var(--border)',
          borderRadius: 8, padding: '6px 10px', fontSize: 11,
          color: 'var(--text-primary)', pointerEvents: 'none',
          zIndex: 9999, fontFamily: 'JetBrains Mono, monospace',
          whiteSpace: 'nowrap', boxShadow: 'var(--shadow)',
        }}>
          <strong style={{ color: 'var(--accent-green)' }}>{tooltip.day.count}</strong>
          {' '}contribution{tooltip.day.count !== 1 ? 's' : ''} on{' '}
          {new Date(tooltip.day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      )}
    </div>
  );
}
