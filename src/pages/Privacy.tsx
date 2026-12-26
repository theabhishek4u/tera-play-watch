import PageShell from "@/components/PageShell";

const Privacy = () => (
  <PageShell label="Privacy" title="Privacy Policy" intro="Tera Player has no accounts and asks for no personal details. This page explains what happens to the information involved in playing a video. Last updated 26 December 2026.">
    <section><h2>Links you paste</h2><p>When you press Watch video, the link is sent to our player service, which asks TeraBox for that share and passes the video back to your browser. We do not keep a list of the links you paste, and we do not store the videos.</p></section>
    <section><h2>What we do not collect</h2><ul><li>No name, email address or phone number. There is no sign-up.</li><li>No payment details. The player is free.</li><li>No TeraBox login. Never enter your TeraBox password here.</li></ul></section>
    <section><h2>Information saved on your device</h2><p>Your choice of light or dark mode is saved in your browser so the site looks the same on your next visit. You can clear it at any time from your browser settings.</p></section>
    <section><h2>Visit statistics and technical records</h2><p>Like most websites, our hosting records basic technical information about each visit, such as the pages opened, clicks, browser type and IP address. We use it to keep the site running and to see which parts are used.</p></section>
    <section><h2>TeraBox</h2><p>Videos are served by TeraBox. When a video plays or downloads, TeraBox handles that request under its own privacy policy. Tera Player is not affiliated with TeraBox.</p></section>
    <section><h2>Changes</h2><p>If this policy changes, the new version will be published on this page with a new date.</p></section>
  </PageShell>
);
export default Privacy;
