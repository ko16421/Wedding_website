import { motion } from "framer-motion";
import heroBg from "@/assets/hero-botanical.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Botanical watercolor illustration"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-background/40" />
      <div className="relative z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm tracking-[0.35em] uppercase font-body text-muted-foreground mb-6"
        >
          Together with their families
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display italic text-foreground leading-tight"
        >
          Emma & James
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-primary/40" />
          <p className="text-lg tracking-[0.2em] uppercase font-body text-muted-foreground">
            Saturday, 12th July 2025
          </p>
          <p className="font-display italic text-xl text-foreground/70">
            The Gardens at Highfield Manor
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
