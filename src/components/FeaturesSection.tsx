import { Download, Smartphone, Globe, Play, Files, Link2 } from "lucide-react";
const features = [
  { icon: Play, title: "A place to press play.", desc: "Watch available public videos directly in your browser." },
  { icon: Download, title: "Keep a copy.", desc: "Download available video files from the same player." },
  { icon: Smartphone, title: "Any screen. Same experience.", desc: "A considered viewing experience on desktop, tablet, and mobile." },
  { icon: Globe, title: "No account needed.", desc: "Access the player without creating a Tera Player account." },
  { icon: Files, title: "More than one video.", desc: "Browse files together when a shared link contains multiple videos." },
  { icon: Link2, title: "Start with a link.", desc: "Bring a public TeraBox share link. No TeraBox app installation required." },
];
const FeaturesSection = () => (
  <section id="features" className="border-y border-border bg-card">
    <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="section-label">02 / THE EXPERIENCE</p><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Less friction.<br />More watching.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">One space for your shared videos.<br />Nothing between you and the next frame.</p></div>
      <div className="mt-10 grid overflow-hidden rounded-md border border-border sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => <article key={f.title} className="relative border-b border-border p-7 last:border-b-0 sm:even:border-l lg:[&:nth-child(3n+2)]:border-l lg:[&:nth-child(3n)]:border-l lg:[&:nth-child(4)]:border-b-0 lg:[&:nth-child(5)]:border-b-0 lg:[&:nth-child(4)]:border-l-0"><div className="flex items-center justify-between"><f.icon className="h-6 w-6" strokeWidth={1.5} /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div><h3 className="mt-8 text-base font-semibold">{f.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{f.desc}</p></article>)}
      </div>
    </div>
  </section>
);
export default FeaturesSection;
