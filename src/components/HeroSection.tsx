import { ArrowDownRight } from "lucide-react";
const HeroSection = () => (
  <section id="home" className="relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 bg-grid" />
    <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-12 text-center md:px-8 md:pb-10 md:pt-16">
      <div className="mb-5 flex items-center justify-center gap-2 font-mono text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-foreground" /> TERABOX, IN YOUR BROWSER</div>
      <h1 className="font-display text-4xl font-semibold leading-tight md:text-6xl">Tera Player<span className="text-muted-foreground">.</span></h1>
      <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-muted-foreground md:text-lg">Your videos. One link away.<br />Watch and download public TeraBox videos, all in one place.</p>
      <div className="mx-auto mt-7 flex max-w-3xl items-center justify-between border-b border-border pb-4 text-left"><span className="section-label">01 / PLAYER</span><ArrowDownRight className="h-4 w-4 text-muted-foreground" /></div>
    </div>
  </section>
);
export default HeroSection;
