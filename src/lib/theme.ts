export type ThemePreference = 'light' | 'dark' | 'system';

export const themePreferences: ThemePreference[] = ['light', 'dark', 'system'];

// The theme-init script in the layout reads this same key before the page paints.
// No stored value means "system", so choosing System clears it.
const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

const listeners = new Set<() => void>();
// Keeps the choice for this visit when the browser blocks localStorage.
let fallbackPreference: ThemePreference = 'system';

export function getThemePreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'system';
  } catch {
    return fallbackPreference;
  }
}

function applyTheme(preference: ThemePreference) {
  const isDark =
    preference === 'dark' || (preference === 'system' && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle('dark', isDark);
}

export function setThemePreference(preference: ThemePreference) {
  fallbackPreference = preference;
  try {
    if (preference === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // Storage is blocked: fallbackPreference covers this visit.
  }
  applyTheme(preference);
  listeners.forEach((listener) => listener());
}

export function subscribeToThemePreference(listener: () => void) {
  const media = window.matchMedia(DARK_QUERY);
  // Follows the device live in System mode, and picks up a choice made in another tab.
  const sync = () => {
    applyTheme(getThemePreference());
    listener();
  };

  listeners.add(listener);
  media.addEventListener('change', sync);
  window.addEventListener('storage', sync);
  return () => {
    listeners.delete(listener);
    media.removeEventListener('change', sync);
    window.removeEventListener('storage', sync);
  };
}
