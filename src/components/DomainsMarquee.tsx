import { useState } from "react";
import { Info, Pause, Play } from "lucide-react";
import { TERABOX_DOMAINS } from "@/lib/terabox";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui/button";

// Short lettermark shown as each link family's icon.
const marks: Record<string, string> = {
  "terabox.com": "TB", "terabox.app": "Ta", "terabox.fun": "Tf", "teraboxapp.com": "TA", "teraboxlink.com": "TL",
  "teraboxshare.com": "TS", "1024tera.com": "1K", "1024terabox.com": "10", "freeterabox.com": "FT",
  "4funbox.com": "4F", "mirrobox.com": "MB", "nephobox.com": "NB", "momerybox.com": "MM", "tibibox.com": "TI", "dubox.com": "DU",
};

const DomainsMarquee = () => {
  const [paused, setPaused] = useState(false);
  return (
  <section aria-labelledby="supported-title" className="border-y border-border bg-card py-12 md:py-16">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <Reveal className="mx-auto max-w-xl text-center">
        <span className="section-label">Supported links</span>
        <h2 id="supported-title" className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">Every TeraBox link, one player.</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Paste a public video share link from any of these TeraBox link addresses.</p>
      </Reveal>
      <div className="mt-7 flex justify-center motion-reduce:hidden">
        <Button variant="ghost" size="sm" aria-pressed={paused} onClick={() => setPaused((value) => !value)} className="gap-2 rounded-full text-xs text-muted-foreground">
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {paused ? "Resume sliding" : "Pause sliding"}
        </Button>
      </div>
      <div className="domains-window mt-4 motion-reduce:mt-8" data-testid="domains-window">
        <div className="domains-track" data-testid="domains-track" style={{ animationPlayState: paused ? "paused" : undefined }}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined} aria-label={duplicate ? undefined : "Supported TeraBox share domains"} className={duplicate ? "domains-group domains-copy" : "domains-group"}>
              {TERABOX_DOMAINS.map((domain) => (
                <li key={domain} className="group flex w-44 shrink-0 flex-col items-center rounded-xl border border-border bg-background px-3 py-6 transition-colors hover:border-foreground/25 hover:bg-muted/40 sm:w-48">
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary font-mono text-sm font-medium text-primary-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 motion-reduce:transform-none">{marks[domain] ?? domain.slice(0, 2).toUpperCase()}</span>
                  <span className="mt-4 text-center text-sm font-medium">{domain}</span>
                  <span className="mt-1 text-xs text-muted-foreground">Share links</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-xs leading-5 text-muted-foreground"><Info aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" /><span>These are all TeraBox share addresses, not separate video sites. The link has to be public for the video to play.</span></p>
    </div>
  </section>
  );
};
export default DomainsMarquee;
