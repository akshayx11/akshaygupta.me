import { useEffect, useState } from "react";
import { Settings, useSettingsManager } from "prozilla-os";
import { Theme } from "@prozilla-os/skins";
import { Monitor, Moon, Sun, Zap, Sparkles } from "lucide-react";
import { PROFILE } from "../data/profile";

export type ThemePreference = "system" | "light" | "dark";

const THEME_STORAGE_KEY = "akshay-os-theme-pref";

export function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return true;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function getSavedThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark" || saved === "system") {
    return saved;
  }
  return "system";
}

export function resolveProzillaTheme(pref: ThemePreference, systemDark: boolean): Theme {
  if (pref === "light") return Theme.Light;
  if (pref === "dark") return Theme.Dark;
  return systemDark ? Theme.Dark : Theme.Light;
}

export function ThemeToggleIndicator() {
  const settingsManager = useSettingsManager();
  const [pref, setPref] = useState<ThemePreference>(getSavedThemePreference);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemPrefersDark);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const resolved = resolveProzillaTheme(pref, systemDark);
    const themeSettings = settingsManager?.getSettings(Settings.THEME);
    void themeSettings?.set("theme", String(resolved));
    document.documentElement.classList.toggle("Light-theme", resolved === Theme.Light);
  }, [pref, systemDark, settingsManager]);

  const cycleTheme = () => {
    const next: ThemePreference =
      pref === "system"
        ? systemDark
          ? "light"
          : "dark"
        : pref === "light"
          ? systemDark
            ? "dark"
            : "system"
          : systemDark
            ? "system"
            : "light";

    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    setPref(next);
  };

  const resolvedIsDark = resolveProzillaTheme(pref, systemDark) === Theme.Dark;
  const label =
    pref === "system"
      ? `Theme: Auto (${resolvedIsDark ? "Dark" : "Light"}) — click to switch`
      : `Theme: ${pref === "dark" ? "Dark" : "Light"} — click to switch`;

  return (
    <button
      type="button"
      className="os-taskbar-indicator-btn"
      onClick={cycleTheme}
      title={label}
      aria-label={label}
    >
      {pref === "system" ? (
        <Monitor size={16} />
      ) : resolvedIsDark ? (
        <Moon size={16} />
      ) : (
        <Sun size={16} />
      )}
      <span className="os-taskbar-indicator-label">
        {pref === "system" ? "Auto" : pref === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  );
}

export function ModeLinksIndicator() {
  return (
    <>
      <a
        href={PROFILE.links.lite}
        className="os-taskbar-link"
        title="Switch to Lite Portfolio Version"
        aria-label="Switch to Lite Version"
      >
        <Zap size={14} />
        <span>Lite</span>
      </a>
      <a
        href={PROFILE.links.intro}
        className="os-taskbar-link"
        title="Open 3D Intro Experience"
        aria-label="Open 3D Intro Experience"
      >
        <Sparkles size={14} />
        <span>Intro</span>
      </a>
    </>
  );
}
