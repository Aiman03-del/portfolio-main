export type AccentTheme = {
  id: string;
  name: string;
  accent: string;
  dark: string;
  light: string;
  mid: string;
  deep: string;
};

export const ACCENT_THEMES: AccentTheme[] = [
  { id: "orange", name: "Orange", accent: "#f96d00", dark: "#d95c00", light: "#ff8f24", mid: "#fb7605", deep: "#ef5d00" },
  { id: "blue", name: "Blue", accent: "#2563eb", dark: "#1d4ed8", light: "#60a5fa", mid: "#3b82f6", deep: "#1e40af" },
  { id: "green", name: "Green", accent: "#059669", dark: "#047857", light: "#34d399", mid: "#10b981", deep: "#065f46" },
  { id: "violet", name: "Violet", accent: "#7c3aed", dark: "#6d28d9", light: "#a78bfa", mid: "#8b5cf6", deep: "#5b21b6" },
  { id: "rose", name: "Rose", accent: "#e11d48", dark: "#be123c", light: "#fb7185", mid: "#f43f5e", deep: "#9f1239" },
];

const STORAGE_KEY = "accent-theme";

export function applyAccentTheme(theme: AccentTheme) {
  const root = document.documentElement;
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--accent-dark", theme.dark);
  root.style.setProperty("--accent-light", theme.light);
  root.style.setProperty("--accent-mid", theme.mid);
  root.style.setProperty("--accent-deep", theme.deep);
  root.dataset.accentTheme = theme.id;
}

export function getStoredAccentTheme(): AccentTheme {
  try {
    const id = localStorage.getItem(STORAGE_KEY);
    return ACCENT_THEMES.find((t) => t.id === id) ?? ACCENT_THEMES[0];
  } catch {
    return ACCENT_THEMES[0];
  }
}

export function setAccentTheme(theme: AccentTheme) {
  applyAccentTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    /* storage unavailable */
  }
}
