import { motion } from "framer-motion";
import { MapPin, Car, BedDouble } from "lucide-react";
import SectionDivider from "./SectionDivider";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const VenueSection = () => {
  return (
    <section id="venue" className="px-4 py-[2px]">
      <div className="container mx-auto max-w-4xl">
        <SectionDivider />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-card mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            The Venues
          </h2>
          <p className="text-foreground/70 font-body tracking-[0.2em] uppercase text-sm">
            ​
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="bg-card rounded-lg p-8 border border-border text-center"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-background/10">
              <MapPin className="w-5 h-5 text-background" />
            </div>
            <h3 className="font-display text-2xl italic text-card-foreground mb-2">Ceremony</h3>
            <p className="text-card-foreground/80 font-body leading-relaxed">
              York House<br />
              Richmond Road<br />
              Twickenham<br />
              TW1 3AA
            </p>
            <p className="mt-4 text-sm text-card-foreground tracking-[0.2em] uppercase font-body">11:30 AM</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ ...fadeIn, visible: { ...fadeIn.visible, transition: { duration: 0.7, delay: 0.2 } } }}
            className="bg-card rounded-lg p-8 border border-border text-center"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-background/10">
              <MapPin className="w-5 h-5 text-background" />
            </div>
            <h3 className="font-display text-2xl italic text-card-foreground mb-2">Reception</h3>
            <p className="text-card-foreground/80 font-body leading-relaxed">
              Harbour Hotel Richmond<br />
              152–158 Richmond Hill<br />
              Richmond<br />
              TW10 6RP
            </p>
            <p className="mt-4 text-sm text-card-foreground tracking-[0.2em] uppercase font-body">1:30 PM onwards</p>
          </motion.div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="bg-card rounded-lg p-8 border border-border text-center"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-background/10">
              <Car className="w-5 h-5 text-background" />
            </div>
            <h3 className="font-display text-2xl italic text-card-foreground mb-2">Parking</h3>
            <p className="text-card-foreground/80 font-body leading-relaxed">
              Five parking spaces have been reserved for our guests at Harbour Hotel Richmond.
              Please let us know in advance if you'd like to claim one. Additional on-street and
              public parking is available nearby.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="bg-card rounded-lg p-8 border border-border text-center"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-background/10">
              <BedDouble className="w-5 h-5 text-background" />
            </div>
            <h3 className="font-display text-2xl italic text-card-foreground mb-2">Accommodation</h3>
            <p className="text-card-foreground/80 font-body leading-relaxed">
              Harbour Hotel Richmond is offering discounted rates for our guests. Please get in
              touch with Kate or Paurakh directly for the booking details.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
