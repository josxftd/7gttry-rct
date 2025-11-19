"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type AccessMode = "standard" | "accessible";
type ModeSource = "auto" | "manual";

const ACCESS_MODE_KEY = "stratus-access-mode";

export default function AccessToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [mode, setMode] = useState<AccessMode>("standard");
  const [modeSource, setModeSource] = useState<ModeSource>("auto");
  const isAccessible = mode === "accessible";

  const applyMode = useCallback((nextMode: AccessMode, source: ModeSource) => {
    setMode(nextMode);
    setModeSource(source);

    if (typeof window === "undefined") return;

    try {
      if (source === "manual") {
        window.localStorage.setItem(ACCESS_MODE_KEY, nextMode);
      } else {
        window.localStorage.removeItem(ACCESS_MODE_KEY);
      }
    } catch (error) {
      console.warn("Unable to persist access mode preference", error);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const storedMode = window.localStorage.getItem(
      ACCESS_MODE_KEY,
    ) as AccessMode | null;

    if (storedMode) {
      applyMode(storedMode, "manual");
    } else {
      const detectedMode: AccessMode = mediaQuery.matches
        ? "accessible"
        : "standard";
      applyMode(detectedMode, "auto");
    }

    const handlePrefersReducedMotion = (event: MediaQueryListEvent) => {
      if (modeSource !== "auto") {
        return;
      }
      applyMode(event.matches ? "accessible" : "standard", "auto");
    };

    const handleHotkey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "a" && event.altKey) {
        event.preventDefault();
        buttonRef.current?.focus();
        applyMode(isAccessible ? "standard" : "accessible", "manual");
      }
    };

    mediaQuery.addEventListener("change", handlePrefersReducedMotion);
    document.addEventListener("keydown", handleHotkey);

    return () => {
      mediaQuery.removeEventListener("change", handlePrefersReducedMotion);
      document.removeEventListener("keydown", handleHotkey);
    };
  }, [applyMode, isAccessible, modeSource]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    document.body.dataset.access = mode;
  }, [mode]);

  const toggleMode = () => {
    applyMode(isAccessible ? "standard" : "accessible", "manual");
  };

  const label = isAccessible
    ? "Disable high contrast accessibility mode"
    : "Enable high contrast accessibility mode";

  const title = isAccessible
    ? "Accessibility: High contrast"
    : "Accessibility: Standard";

  return (
    <button
      ref={buttonRef}
      id="access-toggle"
      className="toggle"
      type="button"
      aria-pressed={isAccessible}
      aria-label={label}
      title={title}
      onClick={toggleMode}
    >
      <span className="toggle__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6v12M8 10l4 2 4-2M10 18h4" />
        </svg>
      </span>
      <span className="sr-only">
        {isAccessible
          ? "Accessibility: High contrast"
          : "Accessibility: Standard"}
      </span>
    </button>
  );
}

