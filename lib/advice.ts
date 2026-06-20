import { ProfileData } from '@/types/github';

export interface AdviceTip {
  id: string;
  category: 'consistency' | 'impact' | 'diversity' | 'community' | 'activity';
  icon: string;
  title: string;
  detail: string;
  impact: 'high' | 'medium' | 'low';
  currentValue: number;
}

const CATEGORY_META = {
  consistency: { icon: '🔥', color: 'var(--accent-green)' },
  impact:      { icon: '⭐', color: 'var(--accent-cyan)' },
  diversity:   { icon: '🌐', color: 'var(--accent-violet)' },
  community:   { icon: '👥', color: 'var(--accent-amber)' },
  activity:    { icon: '⚡', color: 'var(--accent-coral)' },
} as const;

/**
 * Generates ranked, specific advice based on which sub-scores are weakest.
 * isOwnProfile controls pronoun ("you" vs "they") — content/logic is identical either way.
 * Returns the top 3 highest-impact tips, tied to real numbers from the profile.
 */
export function generateAdvice(data: ProfileData, isOwnProfile: boolean = false): AdviceTip[] {
  const { score, currentStreak, longestStreak, totalStars, user, languages, repos } = data;
  const tips: AdviceTip[] = [];
  const you = isOwnProfile ? 'You' : 'They';
  const your = isOwnProfile ? 'your' : 'their';
  const Your = isOwnProfile ? 'Your' : 'Their';

  // ── CONSISTENCY ──
  if (score.consistency < 90) {
    if (currentStreak === 0) {
      tips.push({
        id: 'streak-broken',
        category: 'consistency',
        icon: '🔥',
        title: `${Your} current streak is at 0`,
        detail: `${isOwnProfile ? 'Commit something today, even small, to start a new streak.' : `${you} should commit something to start a new streak.`} ${Your} longest streak was ${longestStreak} day${longestStreak !== 1 ? 's' : ''} — beating it is the fastest way to lift this score.`,
        impact: 'high',
        currentValue: score.consistency,
      });
    } else if (currentStreak < 7) {
      tips.push({
        id: 'streak-short',
        category: 'consistency',
        icon: '🔥',
        title: `${currentStreak}-day streak — keep it going`,
        detail: `${isOwnProfile ? "You're" : "They're"} ${7 - currentStreak} day${7 - currentStreak !== 1 ? 's' : ''} away from a full week. Even a 1-line commit (docs, comments, config) preserves the streak on busy days.`,
        impact: 'medium',
        currentValue: score.consistency,
      });
    } else {
      tips.push({
        id: 'streak-good',
        category: 'consistency',
        icon: '🔥',
        title: `Solid ${currentStreak}-day streak`,
        detail: `Push past ${isOwnProfile ? 'your' : 'the'} record of ${longestStreak} days. Consistency over 30+ days has outsized weight in this score.`,
        impact: 'low',
        currentValue: score.consistency,
      });
    }
  }

  // ── IMPACT ──
  if (score.impact < 70) {
    const ownRepoCount = repos.filter(r => !r.fork).length;
    if (totalStars < 10) {
      tips.push({
        id: 'impact-stars',
        category: 'impact',
        icon: '⭐',
        title: 'Low star count is capping the impact score',
        detail: `${totalStars} total star${totalStars !== 1 ? 's' : ''} across all repos. ${isOwnProfile ? 'Pick your best project, write a real README with a demo GIF or screenshot, and share it on Reddit (r/webdev, r/programming) or X' : `Picking ${your} best project and sharing it with a proper README and demo`} — that alone moves this more than adding new repos does.`,
        impact: 'high',
        currentValue: score.impact,
      });
    } else if (ownRepoCount < 10) {
      tips.push({
        id: 'impact-repos',
        category: 'impact',
        icon: '📦',
        title: `Only ${ownRepoCount} original repos`,
        detail: `Shipping smaller, focused projects rather than one giant monolith helps. 3-4 well-documented small tools often score better than 1 large unfinished one.`,
        impact: 'medium',
        currentValue: score.impact,
      });
    }
  }

  // ── DIVERSITY ──
  if (score.diversity < 60) {
    const langNames = languages.slice(0, 3).map(l => l.name).join(', ');
    tips.push({
      id: 'diversity-langs',
      category: 'diversity',
      icon: '🌐',
      title: `Most repos use ${langNames || 'one language'}`,
      detail: languages.length <= 2
        ? `${isOwnProfile ? 'Try' : 'Trying'} a project in a language outside ${your} comfort zone — Go or Rust for backend, or Python for tooling — would meaningfully shift this. Even one repo in a new language counts.`
        : `Good spread already (${languages.length} languages). One more distinct language would push this further.`,
      impact: languages.length <= 2 ? 'medium' : 'low',
      currentValue: score.diversity,
    });
  }

  // ── COMMUNITY ──
  if (score.community < 60) {
    if (user.followers < 20) {
      tips.push({
        id: 'community-followers',
        category: 'community',
        icon: '👥',
        title: `${user.followers} followers — community reach is low`,
        detail: `Engaging on other repos — opening issues, reviewing PRs, commenting thoughtfully on popular projects in ${your} stack — grows followers more reliably than following others does.`,
        impact: 'medium',
        currentValue: score.community,
      });
    } else {
      tips.push({
        id: 'community-grow',
        category: 'community',
        icon: '👥',
        title: 'Grow visibility through contributions',
        detail: `Contributing to a popular open-source repo (even fixing typos or small bugs) puts ${your} name where more developers see it than solo projects do.`,
        impact: 'low',
        currentValue: score.community,
      });
    }
  }

  // ── ACTIVITY ──
  if (score.activity < 60) {
    tips.push({
      id: 'activity-repos',
      category: 'activity',
      icon: '⚡',
      title: `${user.public_repos} public repos total`,
      detail: `This score rewards having more public work over time. Publishing small experiments, forks with real changes, or old local projects never pushed before all count.`,
      impact: 'medium',
      currentValue: score.activity,
    });
  }

  const impactWeight = { high: 3, medium: 2, low: 1 };
  return tips
    .sort((a, b) => impactWeight[b.impact] - impactWeight[a.impact])
    .slice(0, 3);
}

export function getCategoryMeta(category: AdviceTip['category']) {
  return CATEGORY_META[category];
}