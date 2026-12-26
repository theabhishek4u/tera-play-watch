import { Link2, CornerDownLeft, PlayCircle, Copy, Check, Play, Download, FileVideo } from "lucide-react";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

const STEP_MS = 4500;
const SAMPLE = "https://terabox.com/s/1AbCdEfGh";
const steps = [
  { icon: Link2, title: "Copy the share link", desc: "Open the video in TeraBox, tap Share and copy its public link." },
  { icon: CornerDownLeft, title: "Paste and press Enter", desc: "Paste the link into the box at the top of this page and hit Watch video." },
  { icon: PlayCircle, title: "Watch or download", desc: "The video starts playing here. Tap Download to keep a copy." },
];

const Demo = ({ step }: { step: number }) => (
  <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" />
      <span className="ml-3 min-w-0 flex-1 truncate rounded-md bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">{step === 0 ? "terabox.com/s/1AbCdEfGh" : "Tera Player"}</span>
    </div>
    <div key={step} className="flex min-h-[260px] animate-fade-up flex-col justify-center gap-4 p-5 sm:p-8">
      {step === 0 && (
        <>
          <div className="flex items-center gap-4 rounded-lg border border-border bg-background p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-muted"><FileVideo className="h-6 w-6 text-muted-foreground" strokeWidth={1.5} /></span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">holiday-trip.mp4</p><p className="text-xs text-muted-foreground">Shared video on TeraBox</p></div>
            <span className="flex shrink-0 animate-[press_0.5s_ease-in-out_1s_both] items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"><Copy className="h-3.5 w-3.5" />Copy link</span>
          </div>
          <p className="flex animate-fade-up items-center gap-2 self-center rounded-full border border-border bg-background px-3 py-1.5 text-xs [animation-delay:1500ms]"><Check className="h-3.5 w-3.5" />Link copied</p>
        </>
      )}
      {step === 1 && (
        <div className="flex items-center gap-2 rounded-md border border-ring bg-background p-1.5">
          <Link2 className="ml-2 h-4 w-4 shrink-0 text-muted-foreground" />
          <div className="min-w-0 flex-1 py-2"><span className="inline-block max-w-full animate-[typing_1.8s_steps(30)_0.4s_both] overflow-hidden whitespace-nowrap align-bottom font-mono text-xs sm:text-sm">{SAMPLE}</span><span className="ml-0.5 inline-block h-4 w-px animate-blink bg-foreground align-middle" /></div>
          <span className="flex shrink-0 animate-[press_0.5s_ease-in-out_2.6s_both] items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"><Play className="h-3.5 w-3.5" />Watch video</span>
        </div>
      )}
      {step === 2 && (
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="relative flex aspect-video items-center justify-center bg-media">
            <span className="flex h-14 w-14 animate-[press_0.5s_ease-in-out_0.6s_both] items-center justify-center rounded-full bg-media-foreground"><Play className="ml-0.5 h-6 w-6 fill-media text-media" /></span>
            <div className="absolute inset-x-4 bottom-3 h-1 overflow-hidden rounded-full bg-media-foreground/25"><div className="h-full origin-left animate-[progress_3.4s_linear_1s_both] bg-media-foreground" /></div>
          </div>
          <div className="flex items-center justify-between gap-3 bg-background px-4 py-3">
            <p className="truncate text-sm font-medium">holiday-trip.mp4</p>
            <span className="flex shrink-0 items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"><Download className="h-3.5 w-3.5" />Download</span>
          </div>
        </div>
      )}
    </div>
  </div>
);

const HowItWorks = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, paused]);

  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <Reveal><p className="section-label">01 / HOW IT WORKS</p><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Three steps.<br />About ten seconds.</h2></Reveal>
      <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <Reveal>
          <ol className="space-y-2">
            {steps.map((s, i) => (
              <li key={s.title}>
                <button type="button" onClick={() => setActive(i)} aria-current={active === i ? "step" : undefined} className={cn("relative flex w-full gap-4 overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-5", active === i ? "border-border bg-card shadow-sm" : "border-transparent hover:bg-accent/60")}>
                  <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300", active === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground")}><s.icon className="h-5 w-5" strokeWidth={1.5} /></span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-muted-foreground">STEP 0{i + 1}</span>
                    <span className="mt-1 block text-base font-semibold">{s.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">{s.desc}</span>
                  </span>
                  {active === i && !paused && <span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-foreground" style={{ animation: `progress ${STEP_MS}ms linear both` }} />}
                </button>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={120}><div aria-hidden><Demo step={active} /></div></Reveal>
      </div>
    </section>
  );
};
export default HowItWorks;
