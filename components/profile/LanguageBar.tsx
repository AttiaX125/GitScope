'use client';
import { LanguageStat } from '@/types/github';
import { useState } from 'react';

interface Props { languages: LanguageStat[]; }

export function LanguageBar({ languages }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  if (!languages.length) return null;

  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10 }}>
        Language breakdown
      </div>

      {/* bar */}
      <div style={{ display: 'flex', height: 7, borderRadius: 4, overflow: 'hidden', gap: 2, marginBottom: 12 }}>
        {languages.map(lang => (
          <div key={lang.name}
            style={{
              flex: lang.percentage,
              background: lang.color,
              borderRadius: 3,
              transition: 'opacity 0.15s',
              opacity: hovered && hovered !== lang.name ? 0.35 : 1,
              cursor: 'pointer',
            }}
            onMouseEnter={() => setHovered(lang.name)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
      </div>

      {/* legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px' }}>
        {languages.map(lang => (
          <div key={lang.name}
            className="mono"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 11, color: hovered === lang.name ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer', transition: 'color 0.15s',
            }}
            onMouseEnter={() => setHovered(lang.name)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: lang.color, flexShrink: 0 }} />
            {lang.name} <span style={{ color: 'var(--text-muted)' }}>{lang.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
