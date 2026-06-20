'use client';
import { ProfileData } from '@/types/github';
import { generateAdvice } from '@/lib/advice';
import { useState } from 'react';

const IMPACT_LABEL: Record<string, { label: string; color: string }> = {
  high:   { label: 'High impact',   color: 'var(--accent-coral)'  },
  medium: { label: 'Medium impact', color: 'var(--accent-amber)'  },
  low:    { label: 'Low impact',    color: 'var(--accent-cyan)'   },
};

interface Props {
  data: ProfileData;
  isOwnProfile?: boolean;
}

export function AdviceCard({ data, isOwnProfile = false }: Props) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const tips = generateAdvice(data, isOwnProfile).filter(t => !dismissed.includes(t.id));

  if (tips.length === 0) {
    return (
      <div style={{
        background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
        borderRadius: 14, padding: '20px 18px', textAlign: 'center',
      }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>✅</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
          Strong across the board
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          No major gaps in the score breakdown right now.
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 18px', borderBottom: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
          {isOwnProfile ? '💡 Ways to raise your score' : '💡 Score improvement tips'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {tips.map((tip, i) => {
          const impactMeta = IMPACT_LABEL[tip.impact];
          return (
            <div key={tip.id} style={{
              padding: '14px 18px',
              borderBottom: i < tips.length - 1 ? '0.5px solid var(--border)' : 'none',
              position: 'relative',
            }}>
              <button
                onClick={() => setDismissed(d => [...d, tip.id])}
                title="Dismiss"
                style={{
                  position: 'absolute', top: 12, right: 14,
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text-faint)', fontSize: 14, padding: 2, lineHeight: 1,
                }}
              >✕</button>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, paddingRight: 20 }}>
                <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{tip.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{tip.title}</span>
                    <span className="mono" style={{
                      fontSize: 9, color: impactMeta.color,
                      border: `0.5px solid ${impactMeta.color}`,
                      borderRadius: 10, padding: '1px 7px',
                      textTransform: 'uppercase', letterSpacing: '0.4px',
                    }}>{impactMeta.label}</span>
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {tip.detail}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}