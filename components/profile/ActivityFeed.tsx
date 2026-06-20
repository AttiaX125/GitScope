import { GitHubEvent } from '@/types/github';

const EVENT_META: Record<string, { icon: string; bg: string; color: string; label: (e: GitHubEvent) => string }> = {
  PushEvent: {
    icon: '↑', bg: 'var(--accent-green)', color: 'var(--accent-green)',
    label: e => `Pushed ${e.payload.size ?? 1} commit${(e.payload.size ?? 1) !== 1 ? 's' : ''} to ${e.repo.name.split('/')[1]}`,
  },
  PullRequestEvent: {
    icon: '⤵', bg: 'var(--accent-cyan)', color: 'var(--accent-cyan)',
    label: e => `${e.payload.action === 'closed' && e.payload.pull_request?.merged ? 'Merged' : e.payload.action ?? 'Opened'} PR in ${e.repo.name.split('/')[1]}`,
  },
  WatchEvent: {
    icon: '★', bg: 'var(--accent-amber)', color: 'var(--accent-amber)',
    label: e => `Starred ${e.repo.name}`,
  },
  ForkEvent: {
    icon: '⑂', bg: 'var(--accent-violet)', color: 'var(--accent-violet)',
    label: e => `Forked ${e.repo.name}`,
  },
  IssuesEvent: {
    icon: '!', bg: 'var(--accent-coral)', color: 'var(--accent-coral)',
    label: e => `${e.payload.action ?? 'Opened'} issue in ${e.repo.name.split('/')[1]}`,
  },
  CreateEvent: {
    icon: '+', bg: 'var(--accent-green)', color: 'var(--accent-green)',
    label: e => `Created ${e.payload.ref ? `branch ${e.payload.ref}` : 'repository'} in ${e.repo.name.split('/')[1]}`,
  },
  IssueCommentEvent: {
    icon: '💬', bg: 'var(--accent-cyan)', color: 'var(--accent-cyan)',
    label: e => `Commented on ${e.repo.name.split('/')[1]}`,
  },
  DeleteEvent: {
    icon: '✕', bg: 'var(--accent-coral)', color: 'var(--accent-coral)',
    label: e => `Deleted ${e.payload.ref ?? 'branch'} in ${e.repo.name.split('/')[1]}`,
  },
  ReleaseEvent: {
    icon: '🚀', bg: 'var(--accent-amber)', color: 'var(--accent-amber)',
    label: e => `Published release in ${e.repo.name.split('/')[1]}`,
  },
};

function timeAgo(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return 'just now';
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return `${Math.floor(d / 7)}w ago`;
}

interface Props { events: GitHubEvent[]; }

export function ActivityFeed({ events }: Props) {
  const filtered = events.filter(e => EVENT_META[e.type]).slice(0, 10);

  return (
    <div style={{ background: 'var(--bg-surface)', border: '0.5px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
      <div style={{ padding: '14px 18px', borderBottom: '0.5px solid var(--border)' }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>Recent activity</span>
      </div>
      {filtered.length === 0 && (
        <div style={{ padding: '24px 18px', textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          No public activity found
        </div>
      )}
      {filtered.map((event, i) => {
        const meta = EVENT_META[event.type];
        return (
          <div key={event.id} style={{
            display: 'flex', gap: 12, padding: '11px 18px',
            borderBottom: i < filtered.length - 1 ? '0.5px solid var(--border)' : 'none',
            alignItems: 'flex-start',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8, flexShrink: 0,
              background: `color-mix(in srgb, ${meta.bg} 12%, transparent)`,
              color: meta.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700, marginTop: 1,
              border: `0.5px solid color-mix(in srgb, ${meta.bg} 20%, transparent)`,
            }}>{meta.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {meta.label(event)}
              </div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                {timeAgo(event.created_at)}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
