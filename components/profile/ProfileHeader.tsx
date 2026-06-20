'use client';
import { GitHubUser, LanguageStat } from '@/types/github';
import { LanguageBar } from './LanguageBar';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import Image from 'next/image';

interface Props {
  user: GitHubUser;
  languages: LanguageStat[];
  totalStars: number;
  totalForks: number;
}

function fmtCompact(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

export function ProfileHeader({ user, languages, totalStars, totalForks }: Props) {
  const joinYear = new Date(user.created_at).getFullYear();

  return (
    <div className="profile-grid fade-up" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24, alignItems: 'start' }}>

      {/* ── AVATAR COL ── */}
      <div className="avatar-col" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="avatar-wrap" style={{ position: 'relative', width: '100%' }}>
          <div style={{ width: '100%', aspectRatio: '1', borderRadius: 16, border: '0.5px solid var(--border)', overflow: 'hidden', background: 'var(--bg-elevated)' }}>
            <Image src={user.avatar_url} alt={user.login} width={220} height={220}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} priority />
          </div>
          <div style={{ position: 'absolute', bottom: 12, right: 12, width: 14, height: 14, background: 'var(--accent-green)', borderRadius: '50%', border: '2.5px solid var(--bg-base)' }} />
        </div>

        <div className="mini-stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { val: user.followers, lbl: 'Followers' },
            { val: user.following, lbl: 'Following' },
            { val: user.public_repos, lbl: 'Repos' },
            { val: totalStars, lbl: 'Stars' },
          ].map(({ val, lbl }) => (
            <div key={lbl} style={{ background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 10, padding: '11px 10px', textAlign: 'center' }}>
              <div className="mono" style={{ fontSize: 17, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1, marginBottom: 4 }}>
                <AnimatedNumber value={val} format={fmtCompact} duration={800} />
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.7px' }}>{lbl}</div>
            </div>
          ))}
        </div>

        <a href={user.html_url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <div style={{
            background: 'var(--bg-elevated)', border: '0.5px solid var(--border)',
            borderRadius: 10, padding: '10px 14px', textAlign: 'center',
            fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer',
            transition: 'border-color 0.2s, color 0.2s',
            fontFamily: 'JetBrains Mono, monospace',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-accent)'; (e.currentTarget as HTMLDivElement).style.color = 'var(--accent-green)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLDivElement).style.color = 'var(--text-secondary)'; }}
          >↗ View on GitHub</div>
        </a>
      </div>

      {/* ── INFO COL ── */}
      <div>
        <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.7px', color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: 4 }}>
          {user.name ?? user.login}
        </div>
        <div className="mono" style={{ fontSize: 14, color: 'var(--accent-green)', marginBottom: 14 }}>@{user.login}</div>

        {user.bio && (
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 18, maxWidth: 440 }}>{user.bio}</p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
          {user.location && <Chip>📍 {user.location}</Chip>}
          {user.company && <Chip>🏢 {user.company.replace(/^@/, '')}</Chip>}
          {user.blog && (
            <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              target="_blank" rel="noopener noreferrer"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 8, padding: '5px 11px', fontSize: 12, color: 'var(--accent-cyan)' }}>
              🔗 {user.blog.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </a>
          )}
          {user.twitter_username && (
            <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noopener noreferrer"
              style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 8, padding: '5px 11px', fontSize: 12, color: 'var(--text-secondary)' }}>
              𝕏 @{user.twitter_username}
            </a>
          )}
          <Chip>📅 Joined {joinYear}</Chip>
          {totalForks > 0 && <Chip>🍴 {fmtCompact(totalForks)} forks</Chip>}
        </div>

        <LanguageBar languages={languages} />
      </div>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-elevated)', border: '0.5px solid var(--border)', borderRadius: 8, padding: '5px 11px', fontSize: 12, color: 'var(--text-secondary)' }}>
      {children}
    </span>
  );
}
