import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
const AboutSection = () => (
  <section id="about" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
    <Reveal className="relative overflow-hidden rounded-md border border-border bg-primary px-6 py-14 text-center text-primary-foreground md:px-12 md:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
      <p className="relative font-mono text-xs uppercase opacity-70">06 / About Tera Player</p>
      <h2 className="relative mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">Built around the play button.</h2>
      <p className="relative mx-auto mt-5 max-w-xl text-base leading-7 opacity-80">One simple place to find a shared video, watch it and keep a copy. Got a TeraBox link? You are one paste away.</p>
      <Button asChild variant="secondary" size="lg" className="relative mt-8"><a href="#player">Open the player <ArrowUpRight /></a></Button>
    </Reveal>
  </section>
);
export default AboutSection;
