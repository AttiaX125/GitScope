import { NextRequest, NextResponse } from 'next/server';
import { fetchProfile } from '@/lib/github';

// GitHub username rules: 1–39 chars, alphanumeric or single hyphens, no leading/trailing hyphen
const USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get('username')?.trim();
  if (!username) {
    return NextResponse.json({ error: 'Username is required' }, { status: 400 });
  }
  if (!USERNAME_RE.test(username)) {
    return NextResponse.json({ error: 'Invalid GitHub username format' }, { status: 400 });
  }
  try {
    const data = await fetchProfile(username);
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    const status = msg.includes('Not Found') ? 404 : msg.includes('rate limit') ? 429 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
