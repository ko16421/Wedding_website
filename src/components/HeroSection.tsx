import { motion } from "framer-motion";
import heroBg from "@/assets/site-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col overflow-hidden bg-background">
      {/* Image area - shows the full photo zoomed out */}
      <div className="relative w-full flex-1 min-h-[55vh] md:min-h-[60vh]">
        <img
          src={heroBg}
          alt="Kate and Paurakh holding hands by an illuminated fountain at night"
          className="absolute inset-0 w-full h-full object-contain object-center"
          width={1920}
          height={1080}
        />
        {/* Subtle gradient at the bottom edge so it blends into the text area */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background pointer-events-none" />
      </div>

      {/* Text area - sits below the faces, never covers them */}
      <div className="relative z-10 text-center px-6 md:px-16 w-full max-w-[1600px] mx-auto py-10 md:py-14">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-sm md:text-lg tracking-[0.3em] uppercase font-serif font-normal text-foreground/80 mb-6 md:mb-8"
        >
          Celebrating the marriage of
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="font-display italic leading-[0.95] flex items-center justify-center flex-wrap gap-4 md:gap-8 text-foreground"
        >
          <span className="text-6xl md:text-8xl lg:text-[8rem]">Kate</span>
          <span className="text-5xl md:text-7xl lg:text-[6rem] text-foreground/70">&amp;</span>
          <span className="text-6xl md:text-8xl lg:text-[8rem]">Paurakh</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col items-center justify-center gap-3 mt-8 md:mt-10"
        >
          <div className="w-px h-10 bg-foreground/40" />
          <p className="text-sm md:text-base tracking-[0.3em] uppercase font-body text-foreground/80">
            21 · 06 · 2026
          </p>
          <p className="font-display italic text-lg md:text-xl text-foreground/70">
            York House
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
