'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { useTheme } from '@/lib/theme';
import { getHistory } from '@/lib/history';
import type { ProfileHistoryItem } from '@/types/github';

export function NavBar() {
  const pathname = usePathname();
  const router   = useRouter();
  const { theme, toggle } = useTheme();
  const isHome = pathname === '/';

  // Cmd+K spotlight
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdValue, setCmdValue] = useState('');
  const [history, setHistory] = useState<ProfileHistoryItem[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, [cmdOpen]);

  const openCmd = useCallback(() => { setCmdOpen(true); setCmdValue(''); }, []);
  const closeCmd = useCallback(() => { setCmdOpen(false); setCmdValue(''); }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCmdOpen(o => !o); }
      if (e.key === 'Escape') closeCmd();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeCmd]);

  function handleCmdSearch() {
    const clean = cmdValue.trim().replace(/^.*github\.com\//, '').replace(/\/$/, '');
    if (!clean) return;
    closeCmd();
    router.push(`/user/${encodeURIComponent(clean)}`);
  }

  const suggestions = history.filter(h =>
    !cmdValue || h.username.toLowerCase().includes(cmdValue.toLowerCase()) || (h.name ?? '').toLowerCase().includes(cmdValue.toLowerCase())
  );

  return (
    <>
      <nav className="nav-pad" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 28px', borderBottom: '0.5px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 100,
        background: theme === 'dark' ? 'rgba(10,11,15,0.92)' : 'rgba(244,246,251,0.92)',
        backdropFilter: 'blur(12px)',
        transition: 'background 0.2s',
      }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--accent-green) 0%, var(--accent-cyan) 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
          }}>⬡</div>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.3px', color: 'var(--text-primary)' }}>
            Git<span style={{ color: 'var(--accent-green)' }}>Scope</span>
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Cmd+K trigger */}
          <button onClick={openCmd} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
            borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
            color: 'var(--text-muted)', fontSize: 12,
            fontFamily: 'JetBrains Mono, monospace',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-accent)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'}
          >
            <span style={{ display: 'none' }} className="md-show">Search</span>
            <span style={{
              background: 'var(--bg-elevated)', border: '0.5px solid var(--border)',
              borderRadius: 4, padding: '1px 5px', fontSize: 10, color: 'var(--text-muted)',
            }}>⌘K</span>
          </button>

          {!isHome && (
            <Link href="/" style={{
              background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
              borderRadius: 8, padding: '6px 12px', fontSize: 12,
              color: 'var(--text-secondary)', textDecoration: 'none',
              fontFamily: 'JetBrains Mono, monospace', transition: 'all 0.15s',
            }}>← Home</Link>
          )}

          {/* Theme toggle */}
          <button onClick={toggle} title="Toggle theme" style={{
            width: 34, height: 34, borderRadius: 8,
            background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
            cursor: 'pointer', fontSize: 16, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-accent)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <span className="mono" style={{
            background: 'rgba(88,230,168,0.08)', border: '0.5px solid rgba(88,230,168,0.2)',
            color: 'var(--accent-green)', fontSize: 11, padding: '3px 10px', borderRadius: 20,
          }}>v1.2.0</span>
        </div>
      </nav>

      {/* ── CMD+K SPOTLIGHT ── */}
      {cmdOpen && (
        <div
          onClick={closeCmd}
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
            paddingTop: '15vh',
          }}
        >
          <div onClick={e => e.stopPropagation()} style={{
            width: '100%', maxWidth: 520, margin: '0 16px',
            background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
            borderRadius: 16, overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
          }}>
            {/* input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '0.5px solid var(--border)' }}>
              <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>⌕</span>
              <input
                autoFocus
                value={cmdValue}
                onChange={e => setCmdValue(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleCmdSearch(); }}
                placeholder="Search GitHub username..."
                className="mono"
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  fontSize: 14, color: 'var(--text-primary)', caretColor: 'var(--accent-green)',
                }}
              />
              {cmdValue && (
                <button onClick={handleCmdSearch} style={{
                  background: 'var(--accent-green)', color: '#0A0B0F',
                  border: 'none', borderRadius: 7, padding: '5px 12px',
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>Go ↗</button>
              )}
            </div>

            {/* history */}
            {suggestions.length > 0 && (
              <div>
                <div style={{ padding: '10px 18px 6px', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Recent profiles
                </div>
                {suggestions.map(h => (
                  <div key={h.username}
                    onClick={() => { closeCmd(); router.push(`/user/${h.username}`); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '10px 18px', cursor: 'pointer',
                      transition: 'background 0.1s',
                      borderBottom: '0.5px solid var(--border)',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'var(--bg-elevated)'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={h.avatar} alt={h.username} width={28} height={28}
                      style={{ borderRadius: 8, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{h.name || h.username}</div>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>@{h.username}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--accent-green)' }}>{h.score}/100</span>
                      <span style={{ fontSize: 10, background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 6, padding: '2px 7px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>{h.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {suggestions.length === 0 && !cmdValue && (
              <div style={{ padding: '20px 18px', textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                Type a GitHub username to search
              </div>
            )}

            <div style={{ padding: '10px 18px', display: 'flex', gap: 12, borderTop: '0.5px solid var(--border)' }}>
              <span style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>↵ open</span>
              <span style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
