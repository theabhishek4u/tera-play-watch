import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import Footer from "@/components/Footer";

/** Shared frame for the text pages (privacy, terms, support). */
const PageShell = ({ label, title, intro, children }: { label: string; title: string; intro: string; children: ReactNode }) => {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} — Tera Player`;
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, [title]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 md:px-8">
          <Link to="/" aria-label="Tera Player home" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={1.5} /></span>
            <span className="font-display text-lg font-semibold">Tera Player</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft />Back to player</Link></Button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <div className="animate-fade-up">
          <p className="section-label">{label}</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{title}</h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">{intro}</p>
        </div>
        <div className="mt-10 space-y-8 border-t border-border pt-10 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:mt-2 [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-muted-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-sm [&_ul]:leading-7 [&_ul]:text-muted-foreground">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default PageShell;
