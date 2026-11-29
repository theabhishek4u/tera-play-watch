import { Link2, CornerDownLeft, PlayCircle } from "lucide-react";
import Reveal from "@/components/Reveal";
const steps = [
  { icon: Link2, title: "Copy the share link", desc: "Open TeraBox and copy the public share link of any video." },
  { icon: CornerDownLeft, title: "Paste and press Enter", desc: "Drop it into the player above. We find the video for you." },
  { icon: PlayCircle, title: "Watch or download", desc: "It starts playing right away. Save a copy with one click." },
];
const HowItWorks = () => (
  <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
    <Reveal><p className="section-label">02 / HOW IT WORKS</p><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Three steps.<br />About ten seconds.</h2></Reveal>
    <ol className="relative mt-12 grid gap-4 md:grid-cols-3 md:gap-0">
      <div aria-hidden className="absolute left-0 right-0 top-6 hidden h-px overflow-hidden bg-border md:block"><div className="h-px w-1/4 animate-scan bg-foreground" /></div>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 120} className="relative rounded-md border border-border bg-card p-6 md:mr-4 md:border-0 md:bg-transparent md:p-0 md:pr-8">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card"><s.icon className="h-5 w-5" strokeWidth={1.5} /></div>
          <p className="mt-6 font-mono text-xs text-muted-foreground">STEP 0{i + 1}</p>
          <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.desc}</p>
        </Reveal>
      ))}
    </ol>
  </section>
);
export default HowItWorks;
