'use client';
import { useEffect, useState } from 'react';
import { ProfileData } from '@/types/github';
import { ProfileHeader } from './ProfileHeader';
import { StatsRow } from './StatsRow';
import { ContributionGraph } from './ContributionGraph';
import { RepoGrid } from './RepoGrid';
import { DevScoreCard } from './DevScoreCard';
import { ActivityFeed } from './ActivityFeed';
import { AnalyticsCharts } from './AnalyticsCharts';
import { AdviceCard } from './AdviceCard';
import { addToHistory, getMyUsername, setMyUsername } from '@/lib/history';

interface Props { data: ProfileData; }

export function ProfileView({ data }: Props) {
  const [isMe, setIsMe] = useState(false);

  useEffect(() => {
    addToHistory({
      username: data.user.login,
      name: data.user.name ?? data.user.login,
      avatar: data.user.avatar_url,
      score: data.score.total,
      grade: data.score.grade,
      visitedAt: Date.now(),
    });
    setIsMe(getMyUsername() === data.user.login.toLowerCase());
  }, [data.user.login]);  // eslint-disable-line react-hooks/exhaustive-deps

  function handleClaim() {
    setMyUsername(data.user.login);
    setIsMe(true);
  }

  return (
    <div className="content-pad" style={{ maxWidth: 980, margin: '0 auto', padding: '0 28px 60px' }}>

      {/* Profile header */}
      <div style={{ marginBottom: 24 }}>
        <ProfileHeader user={data.user} languages={data.languages} totalStars={data.totalStars} totalForks={data.totalForks} />
      </div>

      {/* "Is this you?" banner — only if not already claimed */}
      {!isMe && (
        <button onClick={handleClaim} className="fade-up-1" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          width: '100%', textAlign: 'left',
          background: 'var(--bg-surface)', border: '0.5px dashed var(--border-hover)',
          borderRadius: 12, padding: '11px 16px', marginBottom: 20,
          cursor: 'pointer', transition: 'border-color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-accent)'}
        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-hover)'}
        >
          <span style={{ fontSize: 16 }}>👋</span>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            Is this your profile? <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>Claim it</span> to get personalized advice on improving your score.
          </span>
        </button>
      )}

      {isMe && (
        <div className="fade-up-1" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'rgba(88,230,168,0.06)', border: '0.5px solid var(--border-accent)',
          borderRadius: 12, padding: '11px 16px', marginBottom: 20,
        }}>
          <span style={{ fontSize: 16 }}>✓</span>
          <span style={{ fontSize: 12, color: 'var(--accent-green)' }}>
            This is your claimed profile — advice below is personalized for you.
          </span>
        </div>
      )}

      {/* Stats row */}
      <StatsRow data={data} />

      {/* Main grid */}
      <div className="main-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, alignItems: 'start' }}>

        {/* Left col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Contribution graph */}
          <div className="fade-up-2" style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 14, padding: '20px 22px' }}>
            <ContributionGraph days={data.contributions} totalCommits={data.commitCount} />
          </div>

          {/* Analytics charts */}
          <div className="fade-up-3">
            <AnalyticsCharts
              dayOfWeek={data.dayOfWeekStats}
              monthly={data.monthlyActivity}
              repoGrowth={data.repoGrowth}
            />
          </div>

          {/* Repos */}
          <div className="fade-up-4">
            <RepoGrid repos={data.repos} />
          </div>
        </div>

        {/* Right col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="fade-up-2"><DevScoreCard score={data.score} /></div>

          {/* Advice — personalized if claimed, general otherwise */}
          <div className="fade-up-3"><AdviceCard data={data} isOwnProfile={isMe} /></div>

          <div className="fade-up-3"><ActivityFeed events={data.events} /></div>

          {/* Share card */}
          <div className="fade-up-4" style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 14, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10 }}>🔗 Share profile</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <ShareBtn
                label="Copy link"
                onClick={() => navigator.clipboard.writeText(`${window.location.origin}/user/${data.user.login}`)}
              />
              <ShareBtn
                label="Share on X"
                href={`https://twitter.com/intent/tweet?text=Check out ${data.user.name ?? data.user.login}'s GitHub profile — ${data.score.total}/100 dev score (Grade ${data.score.grade}) 🚀&url=${encodeURIComponent(`${typeof window !== 'undefined' ? window.location.origin : 'https://gitscope.dev'}/user/${data.user.login}`)}&via=gitscope`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShareBtn({ label, onClick, href }: { label: string; onClick?: () => void; href?: string }) {
  const style: React.CSSProperties = {
    display: 'block', width: '100%', textAlign: 'center',
    background: 'var(--bg-elevated)', border: '0.5px solid var(--border)',
    borderRadius: 9, padding: '9px 14px', fontSize: 12, cursor: 'pointer',
    color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace',
    textDecoration: 'none', transition: 'border-color 0.15s, color 0.15s',
  };
  const hover = (e: React.MouseEvent, enter: boolean) => {
    const el = e.currentTarget as HTMLElement;
    el.style.borderColor = enter ? 'var(--border-accent)' : 'var(--border)';
    el.style.color = enter ? 'var(--accent-green)' : 'var(--text-secondary)';
  };
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" style={style} onMouseEnter={e => hover(e, true)} onMouseLeave={e => hover(e, false)}>{label}</a>;
  return <button onClick={onClick} style={style} onMouseEnter={e => hover(e, true)} onMouseLeave={e => hover(e, false)}>{label}</button>;
}