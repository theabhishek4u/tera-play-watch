import { ArrowDownRight, ShieldCheck, Zap, Smartphone } from "lucide-react";

const points = [
  { icon: Zap, label: "Plays in seconds" },
  { icon: ShieldCheck, label: "No sign-up" },
  { icon: Smartphone, label: "Any device" },
];

const HeroSection = () => (
  <section id="home" className="relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,hsl(var(--foreground))_30%,transparent_75%)]" />
    <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-14 text-center md:px-8 md:pb-10 md:pt-20">
      <div className="mx-auto mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
        <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ring opacity-60" /><span className="relative h-1.5 w-1.5 rounded-full bg-ring" /></span>
        TERABOX, IN YOUR BROWSER
      </div>
      <h1 className="mx-auto max-w-3xl animate-fade-up font-display text-4xl font-semibold leading-[1.05] tracking-tight [animation-delay:80ms] sm:text-5xl md:text-7xl">
        Paste a link.<br /><span className="text-muted-foreground">Press play.</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl animate-fade-up text-base leading-7 text-muted-foreground [animation-delay:160ms] md:text-lg">
        Tera Player streams and downloads public TeraBox videos right in your browser. No app, no account, no waiting.
      </p>
      <ul className="mx-auto mt-6 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground [animation-delay:240ms]">
        {points.map((p) => <li key={p.label} className="flex items-center gap-2"><p.icon className="h-4 w-4 text-foreground" strokeWidth={1.5} />{p.label}</li>)}
      </ul>
      <div className="mx-auto mt-10 flex max-w-3xl animate-fade-up items-center justify-between border-b border-border pb-4 text-left [animation-delay:320ms]"><span className="section-label">01 / PLAYER</span><ArrowDownRight className="h-4 w-4 text-muted-foreground" /></div>
    </div>
  </section>
);
export default HeroSection;
