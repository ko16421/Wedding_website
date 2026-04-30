import { motion } from "framer-motion";
import heroBg from "@/assets/hero-couple.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Kate and Paurakh holding hands by an illuminated fountain at night"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      {/* Cinematic gradient overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />

      <div className="relative z-10 text-center px-8 md:px-16 w-full max-w-[1600px]">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-6xl md:text-8xl lg:text-[9rem] font-display italic text-white leading-[0.95] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] flex flex-col"
        >
          <span className="block self-start rounded-none text-6xl">Paurakh</span>
          <span className="block text-5xl md:text-7xl my-2 md:my-4 text-white/80 self-center">
            &amp;
          </span>
          <span className="block self-end px-[60px] text-6xl">Kate</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <div className="w-px h-12 bg-white/50" />
          <p className="text-sm md:text-base tracking-[0.3em] uppercase font-body text-white/90">
            21 · 06 · 2026
          </p>
          <p className="font-display italic text-lg md:text-xl text-white/80">
            York House · Twickenham
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
