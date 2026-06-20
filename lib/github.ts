import type {
  GitHubUser, GitHubRepo, GitHubEvent,
  LanguageStat, ContributionDay, DevScore, ProfileData,
  DayOfWeekStat, MonthlyActivity, RepoGrowth,
} from '@/types/github';

const BASE = 'https://api.github.com';

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6', JavaScript: '#F7DF1E', Python: '#3572A5',
  Rust: '#DEA584', Go: '#00ADD8', Java: '#B07219', 'C++': '#F34B7D',
  C: '#555555', CSS: '#563D7C', HTML: '#E34C26', Ruby: '#701516',
  Swift: '#FA7343', Kotlin: '#A97BFF', Dart: '#00B4AB', PHP: '#4F5D95',
  'C#': '#178600', Shell: '#89E051', Vue: '#41B883', Svelte: '#FF3E00',
  Scala: '#DC322F', Haskell: '#5E5086', Elixir: '#6E4A7E', Lua: '#000080',
  R: '#276DC3', MATLAB: '#E16737', Dockerfile: '#384D54',
};

const DAYS_LONG  = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function langColor(name: string) { return LANG_COLORS[name] ?? '#8892A4'; }

async function ghFetch<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, { headers, next: { revalidate: 300 } });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message ?? `GitHub API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

function buildContributions(events: GitHubEvent[]): ContributionDay[] {
  const map = new Map<string, number>();
  const now = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    map.set(d.toISOString().slice(0, 10), 0);
  }
  for (const e of events) {
    const day = e.created_at.slice(0, 10);
    if (map.has(day)) {
      const add = e.type === 'PushEvent' ? (e.payload.size ?? 1) : 1;
      map.set(day, (map.get(day) ?? 0) + add);
    }
  }
  return Array.from(map.entries()).map(([date, count]) => ({
    date, count,
    level: count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 10 ? 3 : 4,
  }));
}

function computeStreaks(days: ContributionDay[]) {
  let current = 0; let longest = 0; let run = 0;
  let countingCurrent = true;
  for (const d of [...days].reverse()) {
    if (d.count > 0) { run++; if (countingCurrent) current = run; if (run > longest) longest = run; }
    else { countingCurrent = false; run = 0; }
  }
  return { current, longest };
}

function computeLanguages(repos: GitHubRepo[]): LanguageStat[] {
  const map = new Map<string, number>();
  for (const r of repos) if (r.language && !r.fork) map.set(r.language, (map.get(r.language) ?? 0) + 1);
  const total = Array.from(map.values()).reduce((a, b) => a + b, 0);
  return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, count]) => ({
    name, count, color: langColor(name),
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));
}

function computeScore(user: GitHubUser, repos: GitHubRepo[], currentStreak: number, longestStreak: number, totalStars: number): DevScore {
  const ownRepos = repos.filter(r => !r.fork);
  const consistency = Math.min(100, Math.round((currentStreak / 30) * 60 + (longestStreak / 100) * 40));
  const impact      = Math.min(100, Math.round(Math.log10(totalStars + 1) * 20 + (ownRepos.length / 50) * 30));
  const diversity   = Math.min(100, Math.round((new Set(repos.map(r => r.language)).size / 10) * 100));
  const community   = Math.min(100, Math.round(Math.log10(user.followers + 1) * 25 + Math.log10(user.public_repos + 1) * 15));
  const activity    = Math.min(100, Math.round((user.public_repos / 80) * 100));
  const total = Math.round(consistency * 0.25 + impact * 0.30 + diversity * 0.15 + community * 0.20 + activity * 0.10);
  const grade: DevScore['grade'] = total >= 90 ? 'S' : total >= 80 ? 'A+' : total >= 70 ? 'A' : total >= 60 ? 'B+' : total >= 50 ? 'B' : total >= 40 ? 'C' : 'D';
  return { total, grade, consistency, impact, diversity, community, activity };
}

function computeDayOfWeek(events: GitHubEvent[]): DayOfWeekStat[] {
  const counts = Array(7).fill(0);
  for (const e of events) counts[new Date(e.created_at).getDay()]++;
  return DAYS_LONG.map((day, i) => ({ day, short: DAYS_SHORT[i], count: counts[i] }));
}

function computeMonthlyActivity(events: GitHubEvent[]): MonthlyActivity[] {
  const map = new Map<string, { commits: number; prs: number; stars: number }>();
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
    map.set(key, { commits: 0, prs: 0, stars: 0 });
  }
  for (const e of events) {
    const d = new Date(e.created_at);
    const key = `${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
    if (!map.has(key)) continue;
    const entry = map.get(key)!;
    if (e.type === 'PushEvent') entry.commits += e.payload.size ?? 1;
    else if (e.type === 'PullRequestEvent') entry.prs++;
    else if (e.type === 'WatchEvent') entry.stars++;
  }
  return Array.from(map.entries()).map(([month, v]) => ({ month, ...v }));
}

function computeRepoGrowth(repos: GitHubRepo[]): RepoGrowth[] {
  const yearMap = new Map<string, number>();
  for (const r of repos) {
    const yr = new Date(r.created_at).getFullYear().toString();
    yearMap.set(yr, (yearMap.get(yr) ?? 0) + 1);
  }
  const sorted = Array.from(yearMap.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  let cumulative = 0;
  return sorted.map(([year, count]) => { cumulative += count; return { year, count, cumulative }; });
}

export async function fetchProfile(username: string): Promise<ProfileData> {
  const [user, repos, events] = await Promise.all([
    ghFetch<GitHubUser>(`/users/${username}`),
    ghFetch<GitHubRepo[]>(`/users/${username}/repos?per_page=100&sort=stars`),
    ghFetch<GitHubEvent[]>(`/users/${username}/events/public?per_page=100`),
  ]);

  const ownRepos   = repos.filter(r => !r.fork);
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);
  const languages  = computeLanguages(repos);
  const contributions = buildContributions(events);
  const { current, longest } = computeStreaks(contributions);
  const score = computeScore(user, repos, current, longest, totalStars);
  const commitCount = events.filter(e => e.type === 'PushEvent').reduce((s, e) => s + (e.payload.size ?? 1), 0);

  const dayMap = new Map<string, number>();
  for (const e of events) {
    const day = new Date(e.created_at).toLocaleDateString('en-US', { weekday: 'long' });
    dayMap.set(day, (dayMap.get(day) ?? 0) + 1);
  }
  const mostActiveDay = [...dayMap.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Monday';

  return {
    user, repos: ownRepos.slice(0, 20), events: events.slice(0, 30),
    languages, contributions, totalStars, totalForks,
    score, mostActiveDay, longestStreak: longest, currentStreak: current, commitCount,
    dayOfWeekStats: computeDayOfWeek(events),
    monthlyActivity: computeMonthlyActivity(events),
    repoGrowth: computeRepoGrowth(repos),
  };
}
