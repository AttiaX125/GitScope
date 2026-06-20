import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme';

export const metadata: Metadata = {
  metadataBase: new URL('https://gitscope.dev'),
  title: { default: 'GitScope — GitHub Profile Analyzer', template: '%s — GitScope' },
  description: 'Analyze any GitHub developer profile instantly. Contributions, language breakdown, top repositories, streaks, and a multi-dimensional developer score.',
  keywords: ['github profile analyzer', 'developer stats', 'github stats'],
  openGraph: { siteName: 'GitScope', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
