import { motion } from "framer-motion";
import heroBg from "@/assets/hero-couple.jpeg";
import wildflowerSprig from "@/assets/wildflower-sprig.png";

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

      {/* Soft botanical accents at corners only */}
      <motion.img
        src={wildflowerSprig}
        alt=""
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ duration: 1.4, delay: 0.6 }}
        className="absolute top-6 left-6 w-20 md:w-28 pointer-events-none select-none -rotate-12 mix-blend-screen"
        width={512}
        height={1024}
      />
      <motion.img
        src={wildflowerSprig}
        alt=""
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ duration: 1.4, delay: 0.7 }}
        className="absolute bottom-6 right-6 w-20 md:w-28 pointer-events-none select-none rotate-12 -scale-x-100 mix-blend-screen"
        width={512}
        height={1024}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs md:text-sm tracking-[0.4em] uppercase font-body text-white/80 mb-8"
        >
          Together with their families
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-6xl md:text-8xl lg:text-[9rem] font-display italic text-white leading-[0.95] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
        >
          Kate
          <span className="block text-3xl md:text-5xl my-2 md:my-4 not-italic font-body tracking-[0.3em] text-white/70">
            &amp;
          </span>
          Paurakh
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
