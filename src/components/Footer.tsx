import SectionDivider from "./SectionDivider";
import wildflowerCluster from "@/assets/wildflower-cluster.png";

const Footer = () => (
  <footer className="relative py-16 px-4 text-center overflow-hidden">
    <img
      src={wildflowerCluster}
      alt=""
      className="absolute -bottom-16 -left-16 w-56 md:w-72 opacity-50 pointer-events-none select-none -rotate-12"
      loading="lazy"
      width={1024}
      height={1024}
    />
    <img
      src={wildflowerCluster}
      alt=""
      className="absolute -bottom-16 -right-16 w-56 md:w-72 opacity-50 pointer-events-none select-none rotate-12 -scale-x-100"
      loading="lazy"
      width={1024}
      height={1024}
    />
    <div className="relative z-10">
    <SectionDivider />
    <p className="font-display italic text-3xl text-card mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">Kate & Paurakh</p>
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
