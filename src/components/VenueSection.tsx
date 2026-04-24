import { motion } from "framer-motion";
import { MapPin, Car } from "lucide-react";
import SectionDivider from "./SectionDivider";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const VenueSection = () => {
  return (
    <section id="venue" className="py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <SectionDivider />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-foreground mb-4">
            The Venue
          </h2>
          <p className="text-muted-foreground font-body tracking-wide">
            We can't wait to celebrate with you at this beautiful location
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
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-2xl italic text-foreground mb-2">Ceremony</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              York House<br />
              Richmond Road<br />
              Twickenham<br />
              TW1 3AA
            </p>
            <p className="mt-4 text-sm text-primary font-body tracking-wide">2:00 PM</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ ...fadeIn, visible: { ...fadeIn.visible, transition: { duration: 0.7, delay: 0.2 } } }}
            className="bg-card rounded-lg p-8 border border-border text-center"
          >
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-2xl italic text-foreground mb-2">Reception</h3>
            <p className="text-muted-foreground font-body leading-relaxed italic">
              Reception venue<br />
              to be confirmed<br />
              <span className="not-italic">&nbsp;</span><br />
              <span className="not-italic">&nbsp;</span>
            </p>
            <p className="mt-4 text-sm text-primary font-body tracking-wide">4:30 PM onwards</p>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mt-12 bg-muted/50 rounded-lg p-8 text-center"
        >
          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
            <Car className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl italic text-foreground mb-3">Parking Information</h3>
          <p className="text-muted-foreground font-body leading-relaxed max-w-2xl mx-auto">
            Complimentary parking is available on the estate grounds. Please follow signs to the
            main car park upon arrival. For those travelling by taxi, the nearest drop-off point
            is at the main entrance. We kindly encourage carpooling where possible.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VenueSection;
