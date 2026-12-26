import { Play, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
const cols = [
  { title: "Product", links: [["Player", "/#player"], ["How it works", "/#how"], ["Features", "/#features"], ["Why Tera Player", "/#benefits"]] },
  { title: "Help", links: [["FAQ", "/#faq"], ["About", "/#about"]] },
];
const pages = [["Support", "/support"], ["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"]];
const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:px-8">
      <div>
        <a href="/#home" className="flex items-center gap-2 font-display text-lg font-semibold"><Play className="h-5 w-5 fill-foreground" />Tera Player</a>
        <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">Watch and download public TeraBox videos in your browser. Free, fast and account-free.</p>
      </div>
      {cols.map((c) => (
        <nav key={c.title} aria-label={c.title}>
          <p className="section-label">{c.title}</p>
          <ul className="mt-4 space-y-3">{c.links.map(([l, h]) => <li key={l}><a href={h} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a></li>)}</ul>
        </nav>
      ))}
      <nav aria-label="Support and legal">
        <p className="section-label">Support and legal</p>
        <ul className="mt-4 space-y-3">{pages.map(([l, to]) => <li key={to}><Link to={to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</Link></li>)}</ul>
      </nav>
    </div>
    <div className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Tera Player. Not affiliated with TeraBox.</p>
        <Button asChild variant="ghost" size="sm" className="self-start sm:self-auto"><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top <ArrowUp /></a></Button>
      </div>
    </div>
  </footer>
);
export default Footer;
