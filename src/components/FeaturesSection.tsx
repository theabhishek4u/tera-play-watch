import { Download, Smartphone, Globe, Play, Files, Gauge } from "lucide-react";
import Reveal from "@/components/Reveal";
const features = [
  { icon: Play, title: "Instant in-browser playback", desc: "Videos stream straight into the page with seeking, fullscreen and picture-in-picture." },
  { icon: Download, title: "One-click download", desc: "Save the video file to your phone or laptop without leaving the page." },
  { icon: Files, title: "Folders and multi-file links", desc: "Shared folders open as a list. Pick any video to watch or save it." },
  { icon: Smartphone, title: "Made for every screen", desc: "Tuned for phones, tablets and laptops, with touch-friendly controls." },
  { icon: Globe, title: "No account, no app", desc: "Skip the TeraBox app and the sign-up. Everything runs in your browser." },
  { icon: Gauge, title: "Adaptive streaming", desc: "The stream loads in small pieces, so playback starts fast even on mobile data." },
];
const FeaturesSection = () => (
  <section id="features" className="border-y border-border bg-card">
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="section-label">02 / FEATURES</p><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Less friction.<br />More watching.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">Everything you need to watch a shared video, and nothing you don't.</p></Reveal>
      <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal as="article" key={f.title} delay={(i % 3) * 90} className="group relative bg-card p-7 transition-colors hover:bg-background">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex items-center justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-md border border-border transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-primary group-hover:text-primary-foreground"><f.icon className="h-5 w-5" strokeWidth={1.5} /></div><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
            <h3 className="mt-8 text-base font-semibold">{f.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{f.desc}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
export default FeaturesSection;
