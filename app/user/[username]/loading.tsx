import { ProfileSkeleton } from '@/components/profile/ProfileSkeleton';
import { NavBar } from '@/components/layout/NavBar';

export default function Loading() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <NavBar />
      <div style={{ paddingTop: 28 }}>
        <ProfileSkeleton />
      </div>
    </div>
  );
}
