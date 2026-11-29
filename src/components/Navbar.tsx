import { Play, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const links = [{ label: "Player", href: "#player" }, { label: "How it works", href: "#how" }, { label: "Features", href: "#features" }, { label: "FAQ", href: "#faq" }];
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#home" aria-label="Tera Player home" className="flex items-center gap-2.5">
          <Play className="h-6 w-6 fill-foreground" strokeWidth={1.5} />
          <span className="font-display text-xl font-semibold">Tera Player</span>
          <span className="ml-1 hidden border-l border-border pl-3 font-mono text-xs text-muted-foreground sm:block">/ WEB PLAYER</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(link => <a key={link.label} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</a>)}
          <Button asChild><a href="#player">Open player <ArrowUpRight /></a></Button>
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {mobileOpen && <div className="border-t border-border px-5 py-3 md:hidden">{links.map(link => <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block py-3 text-sm text-muted-foreground">{link.label}</a>)}</div>}
    </nav>
  );
};
export default Navbar;
