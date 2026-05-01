import { motion } from "framer-motion";
import { Gift, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionDivider from "./SectionDivider";
import wildflowerSprig from "@/assets/wildflower-sprig.png";

const GiftSection = () => {
  return (
    <section id="gifts" className="relative px-4 py-[2px] bg-background overflow-hidden">
      <img
        src={wildflowerSprig}
        alt=""
        className="hidden md:block absolute top-12 left-4 w-20 lg:w-28 opacity-60 pointer-events-none select-none -rotate-12"
        loading="lazy"
        width={512}
        height={1024}
      />
      <img
        src={wildflowerSprig}
        alt=""
        className="hidden md:block absolute bottom-12 right-4 w-20 lg:w-28 opacity-60 pointer-events-none select-none rotate-12 -scale-x-100"
        loading="lazy"
        width={512}
        height={1024}
      />
      <div className="container mx-auto max-w-2xl relative z-10">
        <SectionDivider />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-card mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            Gift List
          </h2>
          <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-card">
            <Gift className="w-7 h-7 text-background" />
          </div>
          <p className="text-foreground/80 font-body leading-relaxed max-w-lg mx-auto mb-4">
            Your presence at our wedding is the greatest gift of all. However, for those who would like to, we have put together a small gift list for inspiration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              className="font-body tracking-[0.2em] uppercase text-sm border-card text-card bg-transparent hover:bg-card hover:text-background gap-2"
              onClick={() => window.open("#", "_blank")}
            >
              View Gift List <ExternalLink className="w-4 h-4" />
            </Button>
            <Button
              className="bg-card text-background hover:bg-card/90 font-body tracking-[0.2em] uppercase text-sm gap-2"
              onClick={() => window.open("#", "_blank")}
            >
              Honeymoon Fund <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GiftSection;
