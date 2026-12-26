import { ArrowRight, Copy, ClipboardPaste, PlayCircle } from "lucide-react";
import { Fragment } from "react";

const steps = [
  { icon: Copy, label: "Copy the TeraBox link" },
  { icon: ClipboardPaste, label: "Paste it below" },
  { icon: PlayCircle, label: "Watch or download" },
];
const lines = [["Paste", "a", "link."], ["Press", "play."]];

const HeroSection = () => (
  <section id="home" className="relative -mt-[68px] overflow-hidden pt-[68px]">
    <div className="pointer-events-none absolute inset-0 animate-grid-drift bg-grid [mask-image:radial-gradient(ellipse_at_top,hsl(var(--foreground))_30%,transparent_75%)]" />
    <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-12 text-center md:px-8 md:pb-10 md:pt-20">
      <h1 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
        {lines.map((words, li) => (
          <span key={li} className={`block ${li === 1 ? "text-muted-foreground" : ""}`}>
            {words.map((w, wi) => (
              <span key={w} className="inline-block animate-fade-up" style={{ animationDelay: `${(li * 3 + wi) * 90}ms` }}>{w}{wi < words.length - 1 && "\u00A0"}</span>
            ))}
          </span>
        ))}
      </h1>
      <p className="mx-auto mt-5 max-w-xl animate-fade-up text-base leading-7 text-muted-foreground [animation-delay:500ms] md:text-lg">
        Tera Player streams and downloads public TeraBox videos right in your browser. No app, no account, no waiting.
      </p>
      <ol className="mx-auto mt-8 flex max-w-3xl animate-fade-up flex-col items-stretch justify-center gap-2 text-sm [animation-delay:620ms] sm:flex-row sm:items-center sm:gap-3">
        {steps.map((s, i) => (
          <Fragment key={s.label}>
            <li className="flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 text-left transition-transform duration-300 hover:-translate-y-0.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs text-primary-foreground">{i + 1}</span>
              <s.icon className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
              <span>{s.label}</span>
            </li>
            {i < steps.length - 1 && <ArrowRight aria-hidden className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" />}
          </Fragment>
        ))}
      </ol>
    </div>
  </section>
);
export default HeroSection;
