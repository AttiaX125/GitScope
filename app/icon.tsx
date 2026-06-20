import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: 'linear-gradient(135deg, #58E6A8 0%, #3DD6F5 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, color: '#0A0B0F', fontWeight: 700,
      }}>
        ⬡
      </div>
    ),
    { ...size }
  );
}
