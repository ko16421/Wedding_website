import SectionDivider from "./SectionDivider";

const Footer = () => (
  <footer className="py-16 px-4 text-center">
    <SectionDivider />
    <p className="font-display italic text-3xl text-foreground mb-2">Kate & Paurakh</p>
    <p className="text-sm text-muted-foreground font-body tracking-[0.2em] uppercase">
      21 · 06 · 2026
    </p>
    <p className="mt-8 text-xs text-muted-foreground/60 font-body">
      Made with love
    </p>
  </footer>
);

export default Footer;
