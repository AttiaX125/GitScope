'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <html lang="en" data-theme="dark">
      <body style={{ margin: 0, background: '#0A0B0F', fontFamily: 'Inter, sans-serif' }}>
        <div style={{
          minHeight: '100vh', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '0 28px', color: '#E8EAF0',
        }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>⚠️</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, letterSpacing: '-0.5px' }}>
            Something went wrong
          </h1>
          <p style={{ fontSize: 14, color: '#7B8099', marginBottom: 32, lineHeight: 1.7, maxWidth: 380 }}>
            An unexpected error occurred. Try refreshing the page or go back home.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={reset} style={{
              background: '#58E6A8', color: '#0A0B0F', border: 'none',
              borderRadius: 10, padding: '11px 24px',
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
            }}>Try again</button>
            <Link href="/" style={{
              background: '#13151D', color: '#7B8099',
              border: '0.5px solid rgba(255,255,255,0.07)',
              borderRadius: 10, padding: '11px 24px',
              fontSize: 13, fontWeight: 600, textDecoration: 'none', display: 'inline-block',
            }}>← Home</Link>
          </div>
        </div>
      </body>
    </html>
  );
}
