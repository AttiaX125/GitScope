import { ProfileHistoryItem } from '@/types/github';

const KEY = 'gs-history';
const MY_USERNAME_KEY = 'gs-my-username';
const MAX = 5;

export function getHistory(): ProfileHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; }
}

export function addToHistory(item: ProfileHistoryItem) {
  if (typeof window === 'undefined') return;
  const existing = getHistory().filter(h => h.username !== item.username);
  const updated = [item, ...existing].slice(0, MAX);
  localStorage.setItem(KEY, JSON.stringify(updated));
}

export function clearHistory() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}

/** "This is me" — lets the app personalize advice copy without any auth */
export function getMyUsername(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(MY_USERNAME_KEY);
}

export function setMyUsername(username: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MY_USERNAME_KEY, username.toLowerCase());
}

export function clearMyUsername() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(MY_USERNAME_KEY);
}