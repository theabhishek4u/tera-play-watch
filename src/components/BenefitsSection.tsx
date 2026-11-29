import { Check, X } from "lucide-react";
import Reveal from "@/components/Reveal";
const rows = [
  ["Watch without installing an app", true, false],
  ["Works without signing in", true, false],
  ["Download straight to your device", true, false],
  ["Same experience on phone and laptop", true, true],
  ["Clean player, no clutter", true, false],
] as const;
const stats = [
  { value: "0", label: "accounts needed" },
  { value: "3", label: "steps to play" },
  { value: "9+", label: "TeraBox domains" },
];
const BenefitsSection = () => (
  <section id="benefits" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
    <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <Reveal>
        <p className="section-label">04 / WHY TERA PLAYER</p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Your time is<br />worth more.</h2>
        <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">The TeraBox app asks you to install, sign in and wait. Tera Player skips all of it, so the video is the first thing you see.</p>
        <dl className="mt-8 grid grid-cols-3 divide-x divide-border rounded-md border border-border bg-card">
          {stats.map((s) => <div key={s.label} className="p-4"><dt className="sr-only">{s.label}</dt><dd className="font-display text-2xl font-semibold md:text-3xl">{s.value}</dd><p className="mt-1 text-xs text-muted-foreground">{s.label}</p></div>)}
        </dl>
      </Reveal>
      <Reveal delay={120} className="overflow-hidden rounded-md border border-border bg-card">
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground sm:gap-x-8"><span>FEATURE</span><span className="w-16 text-center text-foreground">TERA PLAYER</span><span className="w-16 text-center">TERABOX APP</span></div>
        {rows.map(([label, a, b]) => (
          <div key={label} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-b border-border px-5 py-4 text-sm last:border-b-0 sm:gap-x-8">
            <span>{label}</span>
            <span className="flex w-16 justify-center">{a ? <Check className="h-4 w-4" aria-label="Yes" /> : <X className="h-4 w-4 text-muted-foreground" aria-label="No" />}</span>
            <span className="flex w-16 justify-center">{b ? <Check className="h-4 w-4 text-muted-foreground" aria-label="Yes" /> : <X className="h-4 w-4 text-muted-foreground" aria-label="No" />}</span>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);
export default BenefitsSection;
