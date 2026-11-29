import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/Reveal";
const faqs = [
  { q: "Is Tera Player free?", a: "Yes. Paste a link, watch and download without paying or signing up." },
  { q: "Which links work?", a: "Public TeraBox share links, including terabox.com, 1024tera.com, freeterabox.com and other TeraBox mirror domains." },
  { q: "Why won't my link play?", a: "The link may be private, deleted, password-protected or expired. TeraBox can also limit some videos. Check the link opens in TeraBox, then try again." },
  { q: "What format is the download?", a: "Videos are saved as .ts files. They play in VLC, most phones and most video players." },
  { q: "Does it work on my phone?", a: "Yes. Tera Player works in any modern browser on Android, iPhone, tablets and laptops." },
  { q: "Is Tera Player part of TeraBox?", a: "No. Tera Player is an independent tool and is not affiliated with TeraBox." },
];
const FaqSection = () => (
  <section id="faq" className="border-y border-border bg-card">
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.6fr] md:px-8 md:py-24">
      <Reveal><p className="section-label">05 / FAQ</p><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Questions,<br />answered.</h2></Reveal>
      <Reveal delay={100}>
        <Accordion type="single" collapsible className="border-t border-border">
          {faqs.map((f, i) => <AccordionItem key={f.q} value={`f${i}`}><AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger><AccordionContent className="text-sm leading-6 text-muted-foreground">{f.a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
export default FaqSection;
