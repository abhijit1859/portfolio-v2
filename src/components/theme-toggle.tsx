"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <motion.button
      type="button"
      className="theme-toggle"
      aria-label={mounted && resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mounted && resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      whileTap={{ scale: 0.92 }}
    >
      {mounted && resolvedTheme === "dark" ? <Sun size={17} strokeWidth={1.7} /> : <Moon size={17} strokeWidth={1.7} />}
    </motion.button>
  );
}
