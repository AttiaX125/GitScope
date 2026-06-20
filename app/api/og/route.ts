import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const username = searchParams.get('username') ?? 'developer';
  const name     = searchParams.get('name') ?? username;
  const avatar   = searchParams.get('avatar') ?? '';
  const score    = searchParams.get('score') ?? '0';
  const grade    = searchParams.get('grade') ?? 'B';
  const repos    = searchParams.get('repos') ?? '0';
  const stars    = searchParams.get('stars') ?? '0';
  const lang     = searchParams.get('lang') ?? 'Code';
  const followers = searchParams.get('followers') ?? '0';

  const gradeColor: Record<string, string> = {
    S: '#F7C948', 'A+': '#58E6A8', A: '#58E6A8',
    'B+': '#3DD6F5', B: '#3DD6F5', C: '#A78BFA', D: '#F87171',
  };
  const gc = gradeColor[grade] ?? '#58E6A8';

  const fmtNum = (n: string) => {
    const num = parseInt(n);
    return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : n;
  };

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{
    width:1200px;height:630px;
    background:#0A0B0F;
    font-family:'Inter',sans-serif;
    color:#E8EAF0;
    display:flex;align-items:center;
    padding:56px 64px;
    position:relative;
    overflow:hidden;
  }
  body::before{
    content:'';position:absolute;
    top:-200px;right:-100px;
    width:600px;height:600px;
    background:radial-gradient(circle,rgba(88,230,168,0.07) 0%,transparent 70%);
    pointer-events:none;
  }
  body::after{
    content:'';position:absolute;
    bottom:-200px;left:-100px;
    width:500px;height:500px;
    background:radial-gradient(circle,rgba(61,214,245,0.05) 0%,transparent 70%);
    pointer-events:none;
  }
  .left{display:flex;flex-direction:column;flex:1;gap:28px;}
  .brand{display:flex;align-items:center;gap:10px;margin-bottom:4px;}
  .brand-dot{width:28px;height:28px;border-radius:7px;background:linear-gradient(135deg,#58E6A8,#3DD6F5);display:flex;align-items:center;justify-content:center;font-size:15px;}
  .brand-name{font-size:14px;font-weight:600;color:#7B8099;letter-spacing:-0.2px;}
  .brand-name span{color:#58E6A8;}
  .name{font-size:42px;font-weight:700;letter-spacing:-1.5px;line-height:1.1;color:#E8EAF0;}
  .handle{font-family:'JetBrains Mono',monospace;font-size:18px;color:#58E6A8;margin-top:4px;}
  .stats{display:flex;gap:24px;margin-top:8px;}
  .stat{display:flex;flex-direction:column;gap:4px;}
  .stat-val{font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:500;color:#E8EAF0;}
  .stat-lbl{font-size:11px;color:#4A4F65;text-transform:uppercase;letter-spacing:1px;}
  .lang-tag{display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,0.05);border:0.5px solid rgba(255,255,255,0.08);border-radius:8px;padding:7px 14px;font-size:13px;color:#7B8099;font-family:'JetBrains Mono',monospace;}

  .right{display:flex;flex-direction:column;align-items:center;gap:20px;margin-left:48px;}
  .avatar{width:140px;height:140px;border-radius:18px;border:1.5px solid rgba(255,255,255,0.1);overflow:hidden;background:#1C2033;}
  .avatar img{width:100%;height:100%;object-fit:cover;}
  .score-wrap{text-align:center;}
  .score-num{font-family:'JetBrains Mono',monospace;font-size:48px;font-weight:600;line-height:1;color:#E8EAF0;}
  .score-lbl{font-size:11px;color:#4A4F65;text-transform:uppercase;letter-spacing:1.5px;margin-top:4px;}
  .grade{display:inline-block;background:${gc}18;border:1.5px solid ${gc}50;color:${gc};font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:600;padding:6px 18px;border-radius:20px;margin-top:10px;}

  .divider{width:1px;height:180px;background:rgba(255,255,255,0.06);margin:0 24px;}
  .footer{position:absolute;bottom:28px;left:64px;right:64px;display:flex;justify-content:space-between;align-items:center;}
  .footer-left{font-size:12px;color:#2E3248;font-family:'JetBrains Mono',monospace;}
  .footer-right{font-size:12px;color:#2E3248;}
</style>
</head>
<body>
  <div class="left">
    <div>
      <div class="brand">
        <div class="brand-dot">⬡</div>
        <div class="brand-name">Git<span>Scope</span></div>
      </div>
      <div class="name">${name}</div>
      <div class="handle">@${username}</div>
    </div>

    <div class="stats">
      <div class="stat">
        <div class="stat-val">${fmtNum(repos)}</div>
        <div class="stat-lbl">Repos</div>
      </div>
      <div class="stat">
        <div class="stat-val">${fmtNum(stars)}</div>
        <div class="stat-lbl">Stars</div>
      </div>
      <div class="stat">
        <div class="stat-val">${fmtNum(followers)}</div>
        <div class="stat-lbl">Followers</div>
      </div>
    </div>

    <div class="lang-tag">⬡ ${lang}</div>
  </div>

  <div class="divider"></div>

  <div class="right">
    ${avatar ? `<div class="avatar"><img src="${avatar}" alt="${name}"/></div>` : ''}
    <div class="score-wrap">
      <div class="score-num">${score}</div>
      <div class="score-lbl">Dev Score</div>
      <div class="grade">Grade ${grade}</div>
    </div>
  </div>

  <div class="footer">
    <span class="footer-left">gitscope.dev/user/${username}</span>
    <span class="footer-right">GitHub Profile Analyzer</span>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
