"use client";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.theme = dark ? "dark" : "light"; } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="rounded-md p-2 focus-visible:outline-2 focus-visible:outline-blue-600">
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden /><Moon className="h-4 w-4 dark:hidden" aria-hidden />
    </button>
  );
}
