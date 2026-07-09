export const ADMIN_ROUTE = '/source-vault-7f4e2c9b';

const ADMIN_SESSION_KEY = 'aih_admin_session_v1';
const SESSION_DURATION_MS = 4 * 60 * 60 * 1000;
const DEFAULT_ADMIN_USERNAME = 'aih_admin';
const DEFAULT_PASSWORD_HASH = 'd74fa74757ec6f1d80c86863eb5325592e42491e976ecc677ce02d4f122f4f5e';

export interface AdminSession {
  role: 'admin';
  username: string;
  expiresAt: number;
}

function getConfiguredUsername() {
  return import.meta.env.VITE_ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME;
}

function getConfiguredPasswordHash() {
  return import.meta.env.VITE_ADMIN_PASSWORD_HASH || DEFAULT_PASSWORD_HASH;
}

async function sha256(value: string) {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function verifyAdminCredentials(username: string, password: string) {
  const cleanUsername = username.trim();
  if (cleanUsername !== getConfiguredUsername()) return false;
  const passwordHash = await sha256(password);
  return passwordHash === getConfiguredPasswordHash();
}

export function createAdminSession(username: string): AdminSession {
  const session: AdminSession = {
    role: 'admin',
    username: username.trim(),
    expiresAt: Date.now() + SESSION_DURATION_MS,
  };
  sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  return session;
}

export function readAdminSession(): AdminSession | null {
  const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as AdminSession;
    if (session.role !== 'admin' || session.expiresAt < Date.now()) {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    return null;
  }
}

export function clearAdminSession() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
