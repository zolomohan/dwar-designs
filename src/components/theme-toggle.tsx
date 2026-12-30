"use client";

import { useEffect } from "react";

const systemDark = "(prefers-color-scheme: dark)";

/** Colours the browser's own bar to match the page. */
function matchBrowserBar() {
  const { theme } = document.documentElement.dataset;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      const dark = theme ? theme === "dark" : meta.media === systemDark;
      meta.content = dark ? "#171617" : "#ffffff";
    });
}

/**
 * The site follows the device until this is used. A choice that differs from
 * the device is remembered; choosing the device's own setting forgets it.
 */
function toggleTheme() {
  const { dataset } = document.documentElement;
  const system = matchMedia(systemDark).matches ? "dark" : "light";
  const next = (dataset.theme ?? system) === "dark" ? "light" : "dark";

  if (next === system) delete dataset.theme;
  else dataset.theme = next;

  try {
    if (next === system) localStorage.removeItem("theme");
    else localStorage.setItem("theme", next);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
  matchBrowserBar();
}

export function ThemeToggle() {
  useEffect(matchBrowserBar, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid size-10 place-items-center rounded-full border border-strong/25 text-strong transition-colors hover:border-accent hover:text-accent"
    >
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
      {/* Both icons share one spot: one turns away as the other turns in. */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="col-start-1 row-start-1 size-4 fill-current transition duration-500 ease-out dark:scale-0 dark:rotate-90 dark:opacity-0"
      >
        <path d="M20.5 14.6A8.8 8.8 0 0 1 9.4 3.5a8.8 8.8 0 1 0 11.1 11.1Z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="col-start-1 row-start-1 size-4.5 scale-0 -rotate-90 fill-current stroke-current opacity-0 transition duration-500 ease-out dark:scale-100 dark:rotate-0 dark:opacity-100"
      >
        <circle cx="12" cy="12" r="4.5" stroke="none" />
        <path
          d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
