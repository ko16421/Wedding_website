import SectionDivider from "./SectionDivider";

const Footer = () => (
  <footer className="relative py-16 px-4 text-center overflow-hidden">
    <div className="relative z-10">
      <SectionDivider />
      <p className="font-display italic text-3xl text-foreground mb-2">Kate & Paurakh</p>
      <p className="text-sm text-foreground/70 font-body tracking-[0.3em] uppercase">
        21 · 06 · 2026
      </p>
      <p className="mt-8 text-xs text-foreground/50 font-body tracking-[0.2em] uppercase">
        Made with love
      </p>
    </div>
  </footer>
);

export default Footer;
