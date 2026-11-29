import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
const AboutSection = () => (
  <section id="about" className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
    <div><p className="section-label">03 / ABOUT TERA PLAYER</p><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Built around<br />the play button.</h2></div>
    <div><p className="text-base leading-7 text-muted-foreground">Tera Player brings public TeraBox videos into a simple browser-based viewing space. A single place to find your video, watch it, and save an available copy.</p><p className="mt-4 text-sm leading-6 text-muted-foreground">Video availability depends on the original share link and TeraBox access restrictions. Tera Player is an independent tool, not affiliated with TeraBox.</p><Button asChild variant="outline" className="mt-6 rounded-full bg-card px-5"><a href="#player">Back to player <ArrowUpRight /></a></Button></div>
  </section>
);
export default AboutSection;
