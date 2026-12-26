import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";

const Support = () => (
  <PageShell label="Support" title="Help and support" intro="Most problems come from the link itself. These steps fix the common ones.">
    <section><h2>The link is not accepted</h2><ul><li>Copy the full share link from TeraBox, starting with https://.</li><li>Use a TeraBox share link. Links from other sites are not supported.</li></ul></section>
    <section><h2>The video does not load</h2><ul><li>Check that the share is public. Private, deleted, expired and password-protected links cannot be played.</li><li>Press Try again after a moment. TeraBox sometimes refuses a request and accepts the next one.</li><li>Use Open on TeraBox to check that the link still works there.</li></ul></section>
    <section><h2>The video stops early</h2><p>For some shares TeraBox sends only part of the video without a TeraBox login. In that case, open the link on TeraBox to watch the full video.</p></section>
    <section><h2>The download does not start</h2><ul><li>Keep the page open until the progress bar finishes, then look in your browser's downloads.</li><li>Some downloads are saved as a .ts video file. It plays in VLC and most modern video players.</li><li>On iPhone, the file is saved to the Files app under Downloads.</li></ul></section>
    <section><h2>Still need help?</h2><p>Email <a href="mailto:theabhishekyt@gmail.com" className="break-all font-medium text-foreground underline underline-offset-4">theabhishekyt@gmail.com</a> with a description of the problem and any error message you see. Please do not send passwords or private account details.</p></section>
    <Button asChild className="rounded-full"><Link to="/"><Play />Open the player</Link></Button>
  </PageShell>
);
export default Support;
