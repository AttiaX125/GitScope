# GitScope — GitHub Profile Analyzer

Analyze any GitHub developer profile instantly. Contributions, language breakdown, top repositories, streaks, analytics charts, and a multi-dimensional developer score.

## Features

- **Profile overview** — avatar, bio, location, company, social links
- **Contribution heatmap** — full 52-week SVG graph with hover tooltips, light/dark aware
- **Developer score** — graded S/A+/A/B+/B/C/D across 5 dimensions: consistency, impact, diversity, community, activity
- **Language breakdown** — visual bar with percentages across all public repos
- **Analytics charts** — weekday activity, 12-month commit trend, repo growth by year
- **Top repositories** — sortable by stars/recency/forks/size, filterable by name
- **Activity feed** — last 10 public events (pushes, PRs, stars, forks, issues, releases)
- **Dark / Light mode** — toggle anytime, preference saved to localStorage
- **⌘K Spotlight** — keyboard search from anywhere, with recent profile history
- **Shareable URLs** — every profile at `/user/:username`, fully SEO-optimized
- **Open Graph cards** — rich social previews when sharing on Twitter/LinkedIn
- **JSON-LD structured data** — Google rich results per profile
- **Sitemap + robots.txt** — auto-generated
- **ISR caching** — profiles cached for 5 minutes via Next.js revalidation
- **Mobile responsive** — fully adapted layout for all screen sizes

## Tech stack

- **Framework** — Next.js 16 (App Router, TypeScript)
- **Styling** — CSS custom properties (no CSS-in-JS, no Tailwind components)
- **Data** — GitHub REST API v3 (free, no auth required for public data)
- **Fonts** — Inter + JetBrains Mono via Google Fonts
- **Deployment** — Vercel (recommended), any Node.js host

## Getting started

```bash
# 1. Extract and install
tar -xzf gitscope-v1.3.tar.gz
cd gitscope
npm install

# 2. Run locally
npm run dev
# Open http://localhost:3000
```

## Optional: GitHub token (recommended)

Without a token the GitHub API allows 60 requests/hour per IP.  
With a token: **5,000 requests/hour**.

1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **Generate new token (classic)**
3. Add a note (e.g. `gitscope`), set expiration, **leave all scopes unchecked**
4. Copy the token (starts with `ghp_`)
5. Edit `.env.local`:

```env
GITHUB_TOKEN=ghp_your_token_here
```

6. Restart `npm run dev`

## Deploy to Vercel (free)

```bash
npx vercel
```

Then add `GITHUB_TOKEN` in your Vercel project → Settings → Environment Variables.

## Project structure

```
app/
  page.tsx                    # Homepage (server component)
  layout.tsx                  # Root layout with ThemeProvider
  not-found.tsx               # Root 404 page
  error.tsx                   # Root error boundary
  icon.tsx                    # Branded favicon
  robots.ts                   # robots.txt
  sitemap.ts                  # sitemap.xml
  api/
    github/route.ts           # Profile data API endpoint
    og/route.ts               # Open Graph image generator
  user/[username]/
    page.tsx                  # Dynamic profile page (SSR + ISR)
    loading.tsx               # Instant skeleton while fetching
    not-found.tsx             # 404 for unknown usernames
    error.tsx                 # Rate limit / network error page
components/
  layout/
    NavBar.tsx                # Sticky nav with ⌘K and theme toggle
  home/
    HomeClient.tsx            # Hero, search, history, feature cards
  profile/
    ProfileView.tsx           # Full profile layout
    ProfileHeader.tsx         # Avatar, bio, badges, language bar
    StatsRow.tsx              # 4 animated stat cards
    ContributionGraph.tsx     # 52-week SVG heatmap
    AnalyticsCharts.tsx       # Weekday / monthly / repo growth tabs
    RepoGrid.tsx              # Sortable/filterable repo list
    RepoCard.tsx              # Individual repo card
    DevScoreCard.tsx          # Score ring + metric bars
    ActivityFeed.tsx          # Recent public events
    ProfileSkeleton.tsx       # Shimmer loading state
    SearchBar.tsx             # Search input with autocomplete
    LanguageBar.tsx           # Language breakdown bar
  ui/
    AnimatedNumber.tsx        # Animated counter (easeOut)
    Card.tsx / Badge.tsx / Skeleton.tsx / StatCard.tsx
lib/
  github.ts                   # GitHub API fetching + all data computation
  theme.tsx                   # Dark/light theme context
  history.ts                  # localStorage profile history
types/
  github.ts                   # All TypeScript interfaces
```
## How the developer score works

Each profile is scored 0–100 across five weighted dimensions:

| Dimension | Weight | Based on |
|---|---|---|
| Consistency | 25% | Current streak + longest streak |
| Impact | 30% | Total stars + original repo count |
| Diversity | 15% | Number of distinct languages used |
| Community | 20% | Followers + public repo count |
| Activity | 10% | Total public repo count |

Grades: `S` (90+) · `A+` (80+) · `A` (70+) · `B+` (60+) · `B` (50+) · `C` (40+) · `D` (below 40)

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `GITHUB_TOKEN` | No | Personal access token for 5k req/hour (vs 60 without) |

## License

MIT
## Environment variables

| Variable | Required | Description |
|---|---|---|
| `GITHUB_TOKEN` | No | Personal access token for 5k req/hour (vs 60 without) |

## License

MIT
