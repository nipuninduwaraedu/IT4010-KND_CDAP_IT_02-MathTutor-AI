// Placeholder client-side session. TODO: <owner> - replace with the real session
// mechanism agreed for the auth module (for example an httpOnly cookie set by the backend).

export type UserRole = "student" | "teacher";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Session {
  token: string;
  user: SessionUser;
}

const SESSION_KEY = "mathtutor.session";

export function saveSession(session: Session): void {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  window.localStorage.removeItem(SESSION_KEY);
}
