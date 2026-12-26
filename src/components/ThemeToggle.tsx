import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";

type Doc = Document & { startViewTransition?: (cb: () => void) => unknown };

/** Switches between light and dark; the new theme grows out from the button. */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      flushSync(() => setTheme(next));
    };
    const doc = document as Doc;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return apply();
    if (doc.startViewTransition) {
      const r = e.currentTarget.getBoundingClientRect();
      root.style.setProperty("--theme-x", `${r.left + r.width / 2}px`);
      root.style.setProperty("--theme-y", `${r.top + r.height / 2}px`);
      doc.startViewTransition(apply);
      return;
    }
    root.classList.add("theme-fade");
    apply();
    window.setTimeout(() => root.classList.remove("theme-fade"), 400);
  };

  return (
    <Button variant="outline" size="icon" onClick={toggle} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} title={isDark ? "Light mode" : "Dark mode"} className="relative h-9 w-9 overflow-hidden rounded-full bg-card">
      <Sun className={`absolute h-4 w-4 transition-all duration-500 ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
      <Moon className={`absolute h-4 w-4 transition-all duration-500 ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
    </Button>
  );
};
export default ThemeToggle;
