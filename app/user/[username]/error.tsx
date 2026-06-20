'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function UserError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  const isRateLimit = error.message?.includes('rate limit');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 28px' }}>
      <div style={{ fontSize: 56, marginBottom: 20 }}>{isRateLimit ? '⏱' : '⚠️'}</div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.5px', marginBottom: 10 }}>
        {isRateLimit ? 'Rate limit reached' : 'Something went wrong'}
      </h1>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 32, lineHeight: 1.7, maxWidth: 420 }}>
        {isRateLimit
          ? 'GitHub API rate limit hit. Wait a minute and try again, or add a token in .env.local for 5,000 req/hour.'
          : 'Failed to load this profile. GitHub might be down or the request timed out.'}
      </p>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={reset} style={{
          background: 'var(--accent-green)', color: '#0A0B0F',
          border: 'none', borderRadius: 10, padding: '11px 26px',
          fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>Try again</button>
        <Link href="/" style={{
          background: 'var(--bg-surface)', color: 'var(--text-secondary)',
          border: '0.5px solid var(--border)', borderRadius: 10, padding: '11px 26px',
          fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'inline-block',
        }}>← Home</Link>
      </div>
    </div>
  );
}
