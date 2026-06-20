'use client';
import { GitHubRepo } from '@/types/github';

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6', JavaScript: '#F7DF1E', Python: '#3572A5',
  Rust: '#DEA584', Go: '#00ADD8', Java: '#B07219', 'C++': '#F34B7D',
  C: '#555555', CSS: '#563D7C', HTML: '#E34C26', Ruby: '#701516',
  Swift: '#FA7343', Kotlin: '#A97BFF', Vue: '#41B883', Svelte: '#FF3E00',
  Shell: '#89E051', Dart: '#00B4AB', PHP: '#4F5D95', 'C#': '#178600',
};

function fmtNum(n: number) { return n >= 1000 ? `${(n/1000).toFixed(1)}k` : String(n); }

function timeAgo(date: string) {
  const d = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
  if (d === 0) return 'today';
  if (d === 1) return 'yesterday';
  if (d < 7) return `${d}d ago`;
  if (d < 30) return `${Math.floor(d/7)}w ago`;
  if (d < 365) return `${Math.floor(d/30)}mo ago`;
  return `${Math.floor(d/365)}y ago`;
}

interface Props { repo: GitHubRepo; }

export function RepoCard({ repo }: Props) {
  const langColor = repo.language ? (LANG_COLORS[repo.language] ?? '#8892A4') : null;

  return (
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
      <div
        style={{
          background: 'var(--bg-surface)', border: '0.5px solid var(--border)',
          borderRadius: 14, padding: '18px 20px', marginBottom: 10,
          transition: 'border-color 0.2s, background 0.2s', cursor: 'pointer',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = 'rgba(61,214,245,0.3)';
          el.style.background = 'var(--bg-elevated)';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = 'var(--border)';
          el.style.background = 'var(--bg-surface)';
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6, gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: 15 }}>📦</span>
            <span className="mono" style={{ fontSize: 13, fontWeight: 500, color: 'var(--accent-cyan)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {repo.name}
            </span>
          </div>
          <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--accent-amber)', flexShrink: 0 }}>
            ⭐ {fmtNum(repo.stargazers_count)}
          </div>
        </div>

        {repo.description && (
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {repo.description}
          </p>
        )}

        {repo.topics?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
            {repo.topics.slice(0, 4).map(t => (
              <span key={t} style={{
                background: 'rgba(61,214,245,0.08)', border: '0.5px solid rgba(61,214,245,0.15)',
                color: 'var(--accent-cyan)', fontSize: 10, padding: '2px 8px', borderRadius: 20,
                fontFamily: 'JetBrains Mono, monospace',
              }}>{t}</span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {langColor && (
            <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-secondary)' }}>
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: langColor }} />
              {repo.language}
            </div>
          )}
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
            🍴 {fmtNum(repo.forks_count)}
          </div>
          {repo.open_issues_count > 0 && (
            <div className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              ⚠ {repo.open_issues_count}
            </div>
          )}
          <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginLeft: 'auto' }}>
            Updated {timeAgo(repo.pushed_at)}
          </div>
        </div>
      </div>
    </a>
  );
}
