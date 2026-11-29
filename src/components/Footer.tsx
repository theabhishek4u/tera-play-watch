import { Play, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
const Footer = () => (
  <footer className="border-t border-border"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-5 py-8 md:px-8"><a href="#home" className="flex items-center gap-2 text-sm font-semibold"><Play className="h-4 w-4 fill-foreground" />Tera Player</a><p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Tera Player</p><Button asChild variant="ghost" size="icon"><a href="#home" aria-label="Back to top" title="Back to top"><ArrowUp /></a></Button></div></footer>
);
export default Footer;
