import { Metadata } from 'next';
import { HomeClient } from '@/components/home/HomeClient';
import { NavBar } from '@/components/layout/NavBar';

export const metadata: Metadata = {
  title: 'GitScope — GitHub Profile Analyzer',
  description: 'Analyze any GitHub developer profile instantly. Contributions, language breakdown, top repositories, streaks, and a multi-dimensional developer score.',
  keywords: ['github profile analyzer', 'developer stats', 'github stats', 'contribution graph', 'developer score', 'github portfolio'],
  openGraph: {
    title: 'GitScope — GitHub Profile Analyzer',
    description: 'Analyze any GitHub developer profile instantly. Stats, scores, repos, and contributions in one view.',
    type: 'website',
    url: 'https://gitscope.dev',
    siteName: 'GitScope',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'GitScope — GitHub Profile Analyzer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GitScope — GitHub Profile Analyzer',
    description: 'Analyze any GitHub developer profile instantly.',
  },
  alternates: { canonical: 'https://gitscope.dev' },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <NavBar />
      <HomeClient />
    </div>
  );
}
