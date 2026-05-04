import { motion } from "framer-motion";
import heroBg from "@/assets/site-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden pb-16 md:pb-24">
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
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-sm lg:text-lg tracking-[0.3em] uppercase text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] font-serif font-normal pt-[10px] pb-[100px] pr-0 pl-0 my-[200px] md:text-xl px-[10px] mx-[100px] mb-[300px]"
        >
          Celebrating the marriage of
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-6xl md:text-8xl lg:text-[9rem] font-display italic leading-[0.95] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] flex items-center justify-center flex-wrap gap-4 md:gap-8 text-justify mx-0 px-0 py-[50px] my-[100px] text-card mb-[100px] mt-[500px]"
        >
          <span className="text-7xl text-left mx-0 px-[30px] text-card">Kate</span>
          <span className="text-5xl md:text-7xl text-white/80 mx-[40px]">
            &amp;
          </span>
          <span className="text-7xl text-right mx-0">Paurakh</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-32 gap-[15px] flex-col py-0 flex items-center justify-center my-0 md:mt-[100px] mb-[200px]"
        >
          <div className="w-px h-12 bg-white/50" />
          <p className="text-sm md:text-base tracking-[0.3em] uppercase font-body text-white/90">
            21 · 06 · 2026
          </p>
          <p className="font-display italic text-lg md:text-xl text-white/80">
            York House
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
