'use client';
import { GitHubRepo } from '@/types/github';
import { RepoCard } from './RepoCard';
import { useState } from 'react';

type SortKey = 'stars' | 'updated' | 'forks' | 'size';

interface Props { repos: GitHubRepo[]; }

export function RepoGrid({ repos }: Props) {
  const [sort, setSort] = useState<SortKey>('stars');
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);

  const sorted = [...repos].sort((a, b) => {
    if (sort === 'stars') return b.stargazers_count - a.stargazers_count;
    if (sort === 'forks') return b.forks_count - a.forks_count;
    if (sort === 'size') return b.size - a.size;
    return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
  });

  const filtered = sorted.filter(r =>
    !search || r.name.toLowerCase().includes(search.toLowerCase()) ||
    (r.description ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const visible = showAll ? filtered : filtered.slice(0, 6);

  const SORT_OPTS: { key: SortKey; label: string }[] = [
    { key: 'stars', label: '⭐ Stars' },
    { key: 'updated', label: '🕐 Recent' },
    { key: 'forks', label: '🍴 Forks' },
    { key: 'size', label: '📦 Size' },
  ];

  return (
    <div>
      {/* toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', marginRight: 4 }}>
          Repositories
        </div>
        <div style={{ flex: 1, minWidth: 160 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Filter repos..."
            className="mono"
            style={{
              background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
              borderRadius: 8, padding: '6px 12px', fontSize: 12,
              color: 'var(--text-primary)', outline: 'none', width: '100%',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {SORT_OPTS.map(o => (
            <button key={o.key}
              onClick={() => setSort(o.key)}
              style={{
                background: sort === o.key ? 'rgba(88,230,168,0.12)' : 'var(--bg-surface)',
                border: `0.5px solid ${sort === o.key ? 'rgba(88,230,168,0.3)' : 'var(--border)'}`,
                color: sort === o.key ? 'var(--accent-green)' : 'var(--text-muted)',
                borderRadius: 8, padding: '5px 10px', fontSize: 11, cursor: 'pointer',
                fontFamily: 'JetBrains Mono, monospace', transition: 'all 0.15s',
              }}
            >{o.label}</button>
          ))}
        </div>
      </div>

      {visible.map(repo => <RepoCard key={repo.id} repo={repo} />)}

      {filtered.length > 6 && (
        <button onClick={() => setShowAll(v => !v)} style={{
          width: '100%', background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
          borderRadius: 12, padding: '12px', fontSize: 12, color: 'var(--text-secondary)',
          cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace',
          transition: 'border-color 0.2s, color 0.2s', marginTop: 4,
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-accent)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-green)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'; }}
        >
          {showAll ? '↑ Show less' : `↓ Show ${filtered.length - 6} more repos`}
        </button>
      )}
    </div>
  );
}
