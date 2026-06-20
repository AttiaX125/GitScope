'use client';
import { useState, useRef, KeyboardEvent, useEffect } from 'react';

const SUGGESTIONS = [
  'torvalds', 'gaearon', 'sindresorhus', 'tj', 'addyosmani',
  'yyx990803', 'Rich-Harris', 'nicolo-ribaudo', 'antfu', 'wesbos',
];

interface Props {
  onSearch: (username: string) => void;
  loading: boolean;
  defaultValue?: string;
}

export function SearchBar({ onSearch, loading, defaultValue = '' }: Props) {
  const [value, setValue] = useState(defaultValue);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setValue(defaultValue); }, [defaultValue]);

  function handleSubmit() {
    const clean = value.trim().replace(/^.*github\.com\//, '').replace(/\/$/, '');
    if (clean) { onSearch(clean); setShowSuggestions(false); }
  }

  function handleKey(e: KeyboardEvent) {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') setShowSuggestions(false);
  }

  const filtered = SUGGESTIONS.filter(s => s.toLowerCase().includes(value.toLowerCase()) && s !== value);

  return (
    <div style={{ position: 'relative', maxWidth: 540, margin: '0 auto' }}>
      <div style={{
        display: 'flex', alignItems: 'center',
        background: 'var(--bg-surface)',
        border: `0.5px solid ${focused ? 'var(--border-accent)' : 'var(--border-hover)'}`,
        borderRadius: 13, padding: '6px 6px 6px 18px',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: focused ? '0 0 0 3px rgba(88,230,168,0.06)' : 'none',
      }}>
        <span style={{ color: 'var(--text-muted)', fontSize: 16, marginRight: 10, flexShrink: 0 }}>⌕</span>
        <input
          ref={inputRef}
          value={value}
          onChange={e => { setValue(e.target.value); setShowSuggestions(e.target.value.length > 0); }}
          onKeyDown={handleKey}
          onFocus={() => { setFocused(true); if (value) setShowSuggestions(true); }}
          onBlur={() => { setFocused(false); setTimeout(() => setShowSuggestions(false), 160); }}
          placeholder="username or github.com/username"
          className="mono"
          style={{
            flex: 1, background: 'none', border: 'none', outline: 'none',
            fontSize: 13, color: 'var(--text-primary)', caretColor: 'var(--accent-green)',
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={loading || !value.trim()}
          style={{
            background: loading || !value.trim() ? 'var(--bg-elevated)' : 'var(--accent-green)',
            color: loading || !value.trim() ? 'var(--text-muted)' : '#0A0B0F',
            border: 'none', borderRadius: 9, padding: '9px 20px',
            fontSize: 13, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
            transition: 'background 0.2s', display: 'flex', alignItems: 'center', gap: 7,
          }}
        >
          {loading ? (
            <>
              <span style={{
                display: 'inline-block', width: 12, height: 12,
                border: '2px solid var(--text-muted)', borderTopColor: 'transparent',
                borderRadius: '50%', animation: 'spin 0.7s linear infinite',
              }} />
              Analyzing
            </>
          ) : 'Analyze ↗'}
        </button>
      </div>

      {showSuggestions && filtered.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 6,
          background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
          borderRadius: 12, overflow: 'hidden', zIndex: 50,
          boxShadow: 'var(--shadow)',
        }}>
          {filtered.slice(0, 5).map(s => (
            <div key={s}
              onMouseDown={() => { setValue(s); onSearch(s); setShowSuggestions(false); }}
              style={{
                padding: '10px 16px', cursor: 'pointer',
                fontSize: 13, fontFamily: 'JetBrains Mono, monospace',
                color: 'var(--text-secondary)',
                borderBottom: '0.5px solid var(--border)',
                transition: 'background 0.1s, color 0.1s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'var(--bg-elevated)';
                (e.currentTarget as HTMLDivElement).style.color = 'var(--text-primary)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = 'transparent';
                (e.currentTarget as HTMLDivElement).style.color = 'var(--text-secondary)';
              }}
            >
              @{s}
            </div>
          ))}
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
