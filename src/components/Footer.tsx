import SectionDivider from "./SectionDivider";

const Footer = () => (
  <footer className="py-16 px-4 text-center">
    <SectionDivider />
    <p className="font-display italic text-3xl text-foreground mb-2">Emma & James</p>
    <p className="text-sm text-muted-foreground font-body tracking-[0.2em] uppercase">
      12 · 07 · 2025
    </p>
    <p className="mt-8 text-xs text-muted-foreground/60 font-body">
      Made with love
    </p>
  </footer>
);

export default Footer;
