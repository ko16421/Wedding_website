import { motion } from "framer-motion";
import { Palette } from "lucide-react";
import SectionDivider from "./SectionDivider";

const schedule = [
  { time: "11:00", event: "Guests arrive at York House" },
  { time: "11:30", event: "Ceremony begins" },
  { time: "12:00", event: "Pani puri & bubbles on the lawn" },
  { time: "12:45", event: "Depart for the reception" },
  { time: "13:30", event: "Drinks & canapés on the terrace" },
  { time: "14:30", event: "Wedding breakfast" },
  { time: "16:00", event: "Live band" },
  { time: "18:00", event: "Cut the cake & bouquet toss" },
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
    <section id="our-day" className="px-4 bg-background py-[2px]">
      <div className="container mx-auto max-w-3xl">
        <SectionDivider />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-card mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            Our Day
          </h2>
          <p className="text-foreground/70 font-body tracking-[0.2em] uppercase text-sm">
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
                <p className="text-sm tracking-[0.2em] uppercase text-[#cfcdba] font-body">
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
          className="mt-16 rounded-lg p-8 text-center bg-muted border border-border"
        >
          <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-card">
            <Palette className="w-5 h-5 text-background" />
          </div>
          <h3 className="font-display text-xl italic text-foreground mb-3">
            Dress Code & Colour Theme
          </h3>
          <p className="text-foreground/80 font-body leading-relaxed max-w-xl mx-auto mb-4">
            Our dress code is garden party formal.
          </p>
          <p className="text-foreground/80 font-body leading-relaxed max-w-xl mx-auto mb-6">
            Our colour palette includes blues, greens and hints of pink.
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1f567a] border-solid border border-neutral-950/[0.42]" title="Sage" />
            <div className="w-10 h-10 rounded-full bg-sage-deep border border-black/[0.46]" title="Deep sage" />
            <div className="w-10 h-10 rounded-full border bg-[#8cb686] border-black/[0.43]" title="Eucalyptus" />
            <div className="w-10 h-10 rounded-full border bg-[#edd4d9]/[0.88] border-black/[0.42]" title="Blush pink" />
            <div className="w-10 h-10 rounded-full bg-cream border border-black/[0.43]" title="Cream" />
          </div>
          <p className="mt-4 text-xs text-foreground/60 font-body">
            We kindly ask guests to avoid wearing white or black
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleSection;
