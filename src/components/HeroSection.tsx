import { motion } from "framer-motion";
import heroBg from "@/assets/site-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center overflow-hidden bg-background">
      <div className="relative z-10 text-center px-6 md:px-16 w-full max-w-[1600px] mx-auto pt-12 md:pt-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-xl md:text-3xl lg:text-4xl tracking-[0.3em] uppercase font-serif font-normal text-foreground/80"
        >
          Celebrating the marriage of
        </motion.p>

      </div>

      {/* Image with names overlaid on the trees */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="relative w-full flex justify-center my-8 md:my-12 px-[100px]"
      >
        <div className="relative w-full">
          <img
            src={heroBg}
            alt="Kate and Paurakh holding hands by an illuminated fountain at night"
            className="w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_85%,transparent_100%)]"
            width={1920}
            height={1080}
          />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="absolute top-[10%] left-0 right-0 font-display italic leading-[0.95] flex items-center justify-center flex-wrap gap-4 md:gap-8 text-white [text-shadow:_0_4px_24px_rgba(0,0,0,0.85),_0_2px_8px_rgba(0,0,0,0.7),_0_0_40px_rgba(0,0,0,0.5)] text-base"
          >
            <span className="text-7xl lg:text-[10rem] md:text-7xl pr-0 pl-[30px] my-0">Kate</span>
            <span className="text-6xl md:text-8xl lg:text-[7rem] text-white/80">&amp;</span>
            <span className="text-7xl md:text-9xl lg:text-[10rem]">Paurakh</span>
          </motion.h1>
        </div>
      </motion.div>

      <div className="relative z-10 text-center px-6 md:px-16 w-full max-w-[1600px] mx-auto pb-12 md:pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col items-center justify-center gap-3"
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
