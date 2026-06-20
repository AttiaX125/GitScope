export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  visibility: string;
  default_branch: string;
  open_issues_count: number;
  size: number;
  license: { name: string } | null;
}

export interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    action?: string;
    commits?: Array<{ message: string }>;
    pull_request?: { title: string; merged: boolean };
    issue?: { title: string };
    ref?: string;
    size?: number;
  };
}

export interface LanguageStat {
  name: string;
  count: number;
  bytes?: number;
  color: string;
  percentage: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface DevScore {
  total: number;
  grade: 'S' | 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D';
  consistency: number;
  impact: number;
  diversity: number;
  community: number;
  activity: number;
}

export interface DayOfWeekStat {
  day: string;
  short: string;
  count: number;
}

export interface MonthlyActivity {
  month: string;
  commits: number;
  prs: number;
  stars: number;
}

export interface RepoGrowth {
  year: string;
  count: number;
  cumulative: number;
}

export interface ProfileData {
  user: GitHubUser;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  languages: LanguageStat[];
  contributions: ContributionDay[];
  totalStars: number;
  totalForks: number;
  score: DevScore;
  mostActiveDay: string;
  longestStreak: number;
  currentStreak: number;
  commitCount: number;
  dayOfWeekStats: DayOfWeekStat[];
  monthlyActivity: MonthlyActivity[];
  repoGrowth: RepoGrowth[];
}

export interface ProfileHistoryItem {
  username: string;
  name: string;
  avatar: string;
  score: number;
  grade: string;
  visitedAt: number;
}
