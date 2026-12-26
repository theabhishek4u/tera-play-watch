import { Play, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { label: "Player", id: "player" },
  { label: "How it works", id: "how" },
  { label: "Features", id: "features" },
  { label: "FAQ", id: "faq" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
      <nav
        aria-label="Main navigation"
        className={cn(
          "relative mx-auto max-w-6xl overflow-hidden rounded-2xl border transition-all duration-300",
          scrolled || mobileOpen ? "border-border bg-background/85 shadow-sm backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-3 px-3 md:px-4">
          <a href="#home" aria-label="Tera Player home" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6">
              <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={1.5} />
            </span>
            <span className="font-display text-lg font-semibold">Tera Player</span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-border bg-card/70 p-1 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm transition-colors duration-300",
                  active === l.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="icon" className="h-9 w-9 rounded-full bg-card md:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out md:hidden", mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <div className="overflow-hidden" {...(mobileOpen ? {} : { inert: "" })}>
            <div className="border-t border-border p-2">
              {links.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setMobileOpen(false)} className={cn("block rounded-lg px-3 py-3 text-sm transition-colors", active === l.id ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div ref={bar} aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-foreground" />
      </nav>
    </header>
  );
};
export default Navbar;
