import { Link2 } from "lucide-react";
import { TERABOX_DOMAINS } from "@/lib/terabox";
import Reveal from "@/components/Reveal";
import teraboxSymbol from "@/assets/terabox-symbol.png.asset.json";

const DomainsMarquee = () => (
  <section aria-label="Supported links" className="border-y border-border bg-card py-12 md:py-16">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <Reveal>
        <div className="mx-auto max-w-xl text-center">
          <span className="section-label">SUPPORTED LINKS</span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Your TeraBox links. One player.</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Paste a public video share link from any of these TeraBox-family domains into the player above.</p>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TERABOX_DOMAINS.map((domain) => (
            <li key={domain} className="group flex min-w-0 flex-col items-center rounded-xl border border-border bg-background px-2 py-5 transition-[transform,background-color,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:bg-accent/40 hover:shadow-sm motion-reduce:transform-none md:py-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card shadow-sm transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none">
                <img src={teraboxSymbol.url} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-lg" />
              </div>
              <span className="mt-3 max-w-full break-all text-center text-sm font-medium text-foreground">{domain}</span>
              <span className="mt-1 text-xs text-muted-foreground">TeraBox family</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center text-xs leading-5 text-muted-foreground"><Link2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /><span>These are TeraBox-family link domains, not separate video platforms. Playback depends on the share’s access and stream availability.</span></p>
    </div>
  </section>
);
export default DomainsMarquee;
