import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  color?: string;
  bg?: string;
  border?: string;
}

export function Badge({ children, color = 'var(--text-secondary)', bg = 'var(--bg-surface)', border = 'var(--border)' }: BadgeProps) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: bg, color, border: `0.5px solid ${border}`,
      borderRadius: 8, padding: '5px 11px', fontSize: 12,
    }}>
      {children}
    </span>
  );
}
