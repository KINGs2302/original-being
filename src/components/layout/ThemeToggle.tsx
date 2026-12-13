"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { LiquidTabs } from "./LiquidTabs";

type ThemeMode = "light" | "dark";
const STORAGE_KEY = "ob-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const applyTheme = (next: ThemeMode) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LiquidTabs
      compact
      items={[
        {
          id: "light",
          label: <Sun className="h-3.5 w-3.5" aria-label="Light Studio theme" />,
        },
        {
          id: "dark",
          label: <Moon className="h-3.5 w-3.5" aria-label="Dark Obsidian theme" />,
        },
      ]}
      activeIndex={theme === "light" ? 0 : 1}
      onSelect={(item) => applyTheme(item.id as ThemeMode)}
    />
  );
}
