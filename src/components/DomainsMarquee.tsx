const domains = ["terabox.com", "terabox.app", "1024tera.com", "freeterabox.com", "teraboxlink.com", "teraboxshare.com", "4funbox.com", "mirrobox.com", "nephobox.com"];
const DomainsMarquee = () => (
  <section aria-label="Supported links" className="border-y border-border bg-card py-5">
    <div className="mx-auto mb-3 max-w-6xl px-5 text-center md:px-8"><span className="section-label">Works with links from</span></div>
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,hsl(var(--foreground))_12%,hsl(var(--foreground))_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...domains, ...domains].map((d, i) => <span key={i} aria-hidden={i >= domains.length} className="font-mono text-sm text-muted-foreground">{d}</span>)}
      </div>
    </div>
  </section>
);
export default DomainsMarquee;
