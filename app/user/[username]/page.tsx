import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchProfile } from '@/lib/github';
import { ProfileView } from '@/components/profile/ProfileView';
import { ProfileData } from '@/types/github';
import { NavBar } from '@/components/layout/NavBar';

interface Props {
  params: Promise<{ username: string }>;
}

// ISR — revalidate every 5 minutes
export const revalidate = 300;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;

  try {
    const data: ProfileData = await fetchProfile(username);
    const user = data.user;
    const displayName = user.name ?? user.login;
    const topLang = data.languages[0]?.name ?? 'Code';
    const title = `${displayName} (@${user.login}) — GitScope`;
    const description = user.bio
      ? `${user.bio} · ${user.public_repos} repos · ${data.totalStars.toLocaleString()} stars · Grade ${data.score.grade} developer`
      : `${displayName} has ${user.public_repos} public repos, ${data.totalStars.toLocaleString()} stars, and primarily codes in ${topLang}. Developer score: ${data.score.total}/100 (${data.score.grade}).`;

    const ogImage = `/api/og?username=${encodeURIComponent(user.login)}&name=${encodeURIComponent(displayName)}&avatar=${encodeURIComponent(user.avatar_url)}&score=${data.score.total}&grade=${data.score.grade}&repos=${user.public_repos}&stars=${data.totalStars}&lang=${encodeURIComponent(topLang)}&followers=${user.followers}`;

    return {
      title,
      description,
      keywords: [
        user.login, displayName, 'github profile', 'developer stats',
        'github analyzer', topLang, 'open source', 'developer score',
        ...(user.location ? [user.location] : []),
      ],
      authors: [{ name: displayName, url: user.html_url }],
      openGraph: {
        title,
        description,
        type: 'profile',
        url: `https://gitscope.dev/user/${user.login}`,
        images: [{ url: ogImage, width: 1200, height: 630, alt: `${displayName} GitHub profile stats` }],
        siteName: 'GitScope',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [ogImage],
        creator: user.twitter_username ? `@${user.twitter_username}` : '@gitscope',
      },
      alternates: {
        canonical: `https://gitscope.dev/user/${user.login}`,
      },
      robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
      },
    };
  } catch {
    return {
      title: `${username} — GitScope`,
      description: `View ${username}'s GitHub profile stats on GitScope.`,
    };
  }
}

export default async function UserPage({ params }: Props) {
  const { username } = await params;

  let data: ProfileData;
  try {
    data = await fetchProfile(username);
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (msg.includes('Not Found') || msg.includes('404')) notFound();
    throw err;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <NavBar />

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: data.user.name ?? data.user.login,
            url: data.user.html_url,
            image: data.user.avatar_url,
            description: data.user.bio,
            sameAs: [
              data.user.html_url,
              data.user.twitter_username ? `https://twitter.com/${data.user.twitter_username}` : null,
              data.user.blog ?? null,
            ].filter(Boolean),
            jobTitle: 'Software Developer',
            ...(data.user.location && { address: { '@type': 'PostalAddress', addressLocality: data.user.location } }),
            knowsAbout: data.languages.map(l => l.name),
          }),
        }}
      />

      <div style={{ padding: '28px 0 0' }}>
        <ProfileView data={data} />
      </div>
    </div>
  );
}
