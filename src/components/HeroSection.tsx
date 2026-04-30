import { motion } from "framer-motion";
import heroBg from "@/assets/hero-couple.jpeg";
import wildflowerSprig from "@/assets/wildflower-sprig.png";
import wildflowerCluster from "@/assets/wildflower-cluster.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Kate and Paurakh embracing among autumn leaves"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-background/50" />

      <motion.img
        src={wildflowerCluster}
        alt=""
        initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
        animate={{ opacity: 0.85, scale: 1, rotate: -12 }}
        transition={{ duration: 1.4, delay: 0.3 }}
        className="absolute -top-10 -left-10 w-48 md:w-72 lg:w-80 pointer-events-none select-none"
        width={1024}
        height={1024}
      />
      <motion.img
        src={wildflowerCluster}
        alt=""
        initial={{ opacity: 0, scale: 0.9, rotate: 180 }}
        animate={{ opacity: 0.85, scale: 1, rotate: 168 }}
        transition={{ duration: 1.4, delay: 0.4 }}
        className="absolute -bottom-12 -right-10 w-48 md:w-72 lg:w-80 pointer-events-none select-none"
        width={1024}
        height={1024}
      />
      <motion.img
        src={wildflowerSprig}
        alt=""
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 0.7, x: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="hidden md:block absolute top-1/3 -left-4 w-24 lg:w-32 pointer-events-none select-none"
        width={512}
        height={1024}
      />
      <motion.img
        src={wildflowerSprig}
        alt=""
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 0.7, x: 0 }}
        transition={{ duration: 1.2, delay: 0.7 }}
        className="hidden md:block absolute bottom-1/4 -right-4 w-24 lg:w-32 pointer-events-none select-none -scale-x-100"
        width={512}
        height={1024}
      />

      <div className="relative z-10 text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm tracking-[0.35em] uppercase font-body text-muted-foreground mb-6"
        >
          Celebrating the marriage of
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display italic text-foreground leading-tight"
        >
          Kate & Paurakh
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-primary/40" />
          <p className="text-lg tracking-[0.2em] uppercase font-body text-muted-foreground">
            Sunday, 21st June 2026
          </p>
          <p className="font-display italic text-xl text-foreground/70">
            York House, Twickenham
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
