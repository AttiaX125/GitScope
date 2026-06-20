import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg-base)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '0 28px',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          background: 'linear-gradient(135deg, #58E6A8 0%, #3DD6F5 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
        }}>⬡</div>
        <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
          Git<span style={{ color: 'var(--accent-green)' }}>Scope</span>
        </span>
      </div>

      <div className="mono" style={{ fontSize: 64, fontWeight: 700, color: 'var(--bg-elevated)', lineHeight: 1, marginBottom: 20 }}>404</div>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.5px', marginBottom: 10 }}>
        Page not found
      </h1>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 32, lineHeight: 1.7, maxWidth: 380 }}>
        This page doesn't exist. If you're looking for a GitHub profile, search from the homepage.
      </p>
      <Link href="/" style={{
        background: 'var(--accent-green)', color: '#0A0B0F',
        borderRadius: 10, padding: '11px 28px',
        fontSize: 13, fontWeight: 600, textDecoration: 'none',
        display: 'inline-block',
      }}>← Back to GitScope</Link>
    </div>
  );
}
