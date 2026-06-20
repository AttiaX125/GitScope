'use client';
import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SearchBar } from '@/components/profile/SearchBar';
import { getHistory, clearHistory } from '@/lib/history';
import type { ProfileHistoryItem } from '@/types/github';
import Image from 'next/image';

const FEATURED = ['torvalds', 'gaearon', 'sindresorhus', 'yyx990803', 'antfu', 'wesbos'];

export function HomeClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ProfileHistoryItem[]>([]);

  useEffect(() => { setHistory(getHistory()); }, []);

  const analyze = useCallback((username: string) => {
    const clean = username.trim().replace(/^.*github\.com\//, '').replace(/\/$/, '');
    if (!clean) return;
    setLoading(true);
    router.push(`/user/${encodeURIComponent(clean)}`);
  }, [router]);

  function handleClearHistory() { clearHistory(); setHistory([]); }

  return (
    <>
      {/* HERO */}
      <section className="hero-pad" style={{ padding: '80px 28px 56px', textAlign: 'center' }}>
        <p className="mono" style={{ fontSize: 11, color: 'var(--accent-green)', letterSpacing: '2.5px', textTransform: 'uppercase', marginBottom: 20 }}>
          Developer Intelligence
        </p>
        <h1 className="hero-title" style={{
          fontSize: 46, fontWeight: 700, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 16,
          background: 'linear-gradient(135deg, var(--text-primary) 30%, var(--text-muted) 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          Analyze any GitHub profile<br />in seconds
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 40, lineHeight: 1.6 }}>
          Contributions · Languages · Repos · Developer Score
        </p>

        <SearchBar onSearch={analyze} loading={loading} />

        {/* Keyboard hint */}
        <p style={{ marginTop: 14, fontSize: 12, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>
          Press <kbd style={{ background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 5, padding: '2px 6px', fontSize: 11 }}>⌘K</kbd> anywhere to search
        </p>

        {/* Recent history */}
        {history.length > 0 && (
          <div style={{ marginTop: 36, maxWidth: 540, margin: '36px auto 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Recent profiles</p>
              <button onClick={handleClearHistory} style={{ background: 'none', border: 'none', fontSize: 11, color: 'var(--text-faint)', cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace' }}>
                clear
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {history.map(h => (
                <div key={h.username} onClick={() => analyze(h.username)} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
                  borderRadius: 12, padding: '10px 14px', cursor: 'pointer',
                  transition: 'border-color 0.15s',
                  textAlign: 'left',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-accent)'}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'}
                >
                  <Image src={h.avatar} alt={h.username} width={32} height={32} style={{ borderRadius: 8, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {h.name}
                    </div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>@{h.username}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <span className="mono" style={{ fontSize: 12, color: 'var(--accent-green)' }}>{h.score}/100</span>
                    <span style={{ fontSize: 11, background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 6, padding: '2px 8px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
                      {h.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured profiles */}
        <div style={{ marginTop: 36 }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Featured profiles
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
            {FEATURED.map(u => (
              <button key={u} onClick={() => analyze(u)} className="mono" style={{
                background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
                borderRadius: 8, padding: '6px 14px', fontSize: 12,
                color: 'var(--text-secondary)', cursor: 'pointer', transition: 'all 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-accent)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-green)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'; }}
              >@{u}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section style={{ maxWidth: 960, margin: '0 auto', padding: '0 28px 80px' }}>
        <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {[
            { icon: '📊', title: 'Contribution Graph', desc: 'Full 52-week heatmap with hover tooltips and intensity levels' },
            { icon: '🏆', title: 'Developer Score', desc: 'Graded S/A/B/C across consistency, impact, diversity, community' },
            { icon: '🌐', title: 'Language Breakdown', desc: 'Visual distribution with percentages across all public repos' },
            { icon: '📈', title: 'Analytics Charts', desc: 'Weekday activity, monthly commit trend, and repo growth over time' },
            { icon: '🔗', title: 'Shareable URLs', desc: 'Every profile has its own SEO-optimized URL you can share anywhere' },
            { icon: '☀️', title: 'Dark & Light Mode', desc: 'Toggle between themes anytime — preference saved automatically' },
          ].map(f => (
            <div key={f.title} style={{
              background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
              borderRadius: 14, padding: '22px 20px', transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-hover)'}
            onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'}
            >
              <div style={{ fontSize: 24, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 7 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.65 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '0.5px solid var(--border)', padding: '20px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>GitScope — Built with Next.js + GitHub API</span>
        <span className="mono" style={{ fontSize: 11, color: 'var(--text-faint)' }}>Free · No auth required · ⌘K to search</span>
      </footer>
    </>
  );
}
