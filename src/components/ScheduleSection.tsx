import { motion } from "framer-motion";
import { Palette } from "lucide-react";
import SectionDivider from "./SectionDivider";

const schedule = [
  { time: "11:00", event: "Guests arrive at York House" },
  { time: "11:30", event: "Ceremony begins" },
  { time: "12:00", event: "Pani puri & bubbles on the lawn" },
  { time: "12:45", event: "Depart for the reception" },
  { time: "13:30", event: "Drinks & canapés on the terrace" },
  { time: "14:30", event: "Wedding breakfast in the Orion Suite" },
  { time: "16:00", event: "Live band" },
  { time: "18:00", event: "Cutting of the cake & bouquet toss" },
  { time: "18:30", event: "Music & dancing" },
  { time: "22:30", event: "Carriages" },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const ScheduleSection = () => {
  return (
    <section id="our-day" className="py-24 px-4 bg-card/50">
      <div className="container mx-auto max-w-3xl">
        <SectionDivider />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-foreground mb-4">
            Our Day
          </h2>
          <p className="text-muted-foreground font-body tracking-wide">
            Here's what to expect
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-border" />
          {schedule.map((item, i) => (
            <motion.div
              key={item.time}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className={`flex items-center mb-8 ${
                i % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
            >
              <div className={`w-1/2 ${i % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                <p className="text-sm tracking-[0.15em] uppercase text-primary font-body">
                  {item.time}
                </p>
                <p className="font-display text-lg italic text-foreground">{item.event}</p>
              </div>
              <div className="relative z-10">
                <div className="w-3 h-3 rounded-full bg-primary border-2 border-background" />
              </div>
              <div className="w-1/2" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 bg-secondary/50 rounded-lg p-8 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
            <Palette className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl italic text-foreground mb-3">
            Dress Code & Colour Theme
          </h3>
          <p className="text-muted-foreground font-body leading-relaxed max-w-xl mx-auto mb-4">
            We'd love for our guests to dress in semi-formal / cocktail attire.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed max-w-xl mx-auto mb-6">
            Our colour palette is inspired by nature — soft sage greens with hints of blush pink.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage border border-border" title="Sage" />
            <div className="w-10 h-10 rounded-full bg-sage-deep border border-border" title="Deep sage" />
            <div className="w-10 h-10 rounded-full bg-eucalyptus border border-border" title="Eucalyptus" />
            <div className="w-10 h-10 rounded-full bg-blush border border-border" title="Blush pink" />
            <div className="w-10 h-10 rounded-full bg-cream border border-border" title="Cream" />
          </div>
          <p className="mt-4 text-xs text-muted-foreground font-body">
            We kindly ask guests to avoid wearing white or black
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleSection;
