'use client';
import Link from 'next/link';

export default function UserNotFound() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 28px' }}>
      <div style={{ fontSize: 56, marginBottom: 20 }}>🔍</div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.5px', marginBottom: 10 }}>
        Profile not found
      </h1>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 32, lineHeight: 1.7, maxWidth: 400 }}>
        This GitHub user doesn't exist or their profile is private.
        Double-check the username and try again.
      </p>
      <Link href="/" style={{
        background: 'var(--accent-green)', color: '#0A0B0F',
        borderRadius: 10, padding: '11px 26px',
        fontSize: 13, fontWeight: 600, textDecoration: 'none',
        display: 'inline-block',
      }}>
        ← Back to search
      </Link>
    </div>
  );
}
