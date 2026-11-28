// Demo auth – session disimpan di localStorage untuk prototipe
// Ganti dengan Supabase Auth untuk produksi

export type DemoRole = "admin" | "pendata" | null;

export interface DemoSession {
  role: DemoRole;
  nama: string;
  distrik?: string;
}

const KEY = "potensia_demo_session";

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setDemoSession(session: DemoSession) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function clearDemoSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}

export const DEMO_USERS = {
  admin: {
    role: "admin" as DemoRole,
    nama: "Ahmad Yusuf (Demo Admin)",
    distrik: undefined,
  },
  pendata: {
    role: "pendata" as DemoRole,
    nama: "Maria Kogoya (Demo Pendata)",
    distrik: "Sentani",
  },
};
