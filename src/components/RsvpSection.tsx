import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import SectionDivider from "./SectionDivider";
import { supabase } from "@/integrations/supabase/client";

const STARTERS = [
  "Chicken liver pâté with onion jam, soft herb salad, ciabatta bread",
  "Smoked salmon cannelloni, avocado salsa, caviar, lemon dressing",
  "Roasted red pepper and tomato & basil soup",
];

const MAINS = [
  "Roast chicken breast with white truffle mash, wild mushroom sauce and broccoli",
  "Beef sirloin, fondant potato, caramelised onion, seasonal veg and red wine jus",
  "Truffle wellington — aubergine set on portobello mushroom with mushroom duxelles, herb crust and puff pastry",
];

const DESSERTS = [
  "Brownie with white chocolate ice cream, raspberry, mint",
  "Warm apple and blackberry crumble and custard",
  "White chocolate and strawberry Eton mess",
];

const RsvpSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "",
    starter: "",
    main: "",
    dessert: "",
    dietary: "",
    parking: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("submit-rsvp", { body: formData });
      if (error) throw error;
      toast.success("Thank you for your RSVP!", {
        description: "We've received your response and can't wait to celebrate with you.",
      });
      setFormData({ name: "", email: "", attending: "", starter: "", main: "", dessert: "", dietary: "", parking: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong", {
        description: "Please try again, or contact us directly if the issue persists.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const renderCourse = (label: string, field: "starter" | "main" | "dessert", options: string[]) => (
    <div className="space-y-2">
      <Label className="font-body text-sm tracking-wide">{label} *</Label>
      <div className="flex flex-col gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => update(field, opt)}
            className={`py-3 px-4 rounded-md border text-sm font-body text-left transition-all duration-300 ${
              formData[field] === opt
                ? "border-primary bg-primary text-primary-foreground"
                : "border-primary/30 bg-transparent text-card-foreground/70 hover:border-primary/60"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="rsvp" className="px-4 py-[2px]">
      <div className="container mx-auto max-w-2xl">
        <SectionDivider />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-foreground mb-4">RSVP</h2>
          <p className="text-foreground/70 font-body tracking-[0.2em] uppercase text-sm">
            Kindly respond by 1st May 2026
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-card text-card-foreground rounded-lg p-8 md:p-10 border border-border space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="font-body text-sm tracking-wide">Full Name *</Label>
              <Input
                required
                value={formData.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                className="bg-card-foreground/5 border-card-foreground/20 text-card-foreground placeholder:text-card-foreground/40"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-body text-sm tracking-wide">Email *</Label>
              <Input
                required
                type="email"
                value={formData.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="your@email.com"
                className="bg-card-foreground/5 border-card-foreground/20 text-card-foreground placeholder:text-card-foreground/40"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="font-body text-sm tracking-wide">Will you be attending? *</Label>
            <div className="flex gap-4">
              {["Joyfully accepts", "Regretfully declines"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => update("attending", opt)}
                  className={`flex-1 py-3 px-4 rounded-md border text-sm font-body transition-all duration-300 ${
                    formData.attending === opt
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/30 bg-transparent text-card-foreground/70 hover:border-primary/60"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {formData.attending === "Joyfully accepts" && (
            <>
              <p className="font-body text-sm text-muted-foreground italic font-semibold">
                If we have invited one of your loved ones, please ask them to complete this form separately so they can register their meal preferences.
              </p>
              <div className="space-y-6">
                <div className="space-y-1">
                  <Label className="font-body text-sm tracking-wide text-foreground">Meal Preferences</Label>
                  <p className="font-body text-sm text-muted-foreground">
                    Please select your preferred starter, main and dessert.
                  </p>
                </div>
                {renderCourse("Starter", "starter", STARTERS)}
                {renderCourse("Main", "main", MAINS)}
                {renderCourse("Dessert", "dessert", DESSERTS)}
              </div>

              <div className="space-y-2">
                <Label className="font-body text-sm tracking-wide">
                  Dietary Requirements or Allergies
                </Label>
                <Input
                  value={formData.dietary}
                  onChange={(e) => update("dietary", e.target.value)}
                  placeholder="Please let us know of any dietary needs"
                  className="bg-card-foreground/5 border-card-foreground/20 text-card-foreground placeholder:text-card-foreground/40"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-body text-sm tracking-wide">Will you require parking? *</Label>
                <div className="flex gap-4">
                  {["Yes, please", "No, thank you"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => update("parking", opt)}
                      className={`flex-1 py-3 px-4 rounded-md border text-sm font-body transition-all duration-300 ${
                        formData.parking === opt
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-primary/30 bg-transparent text-card-foreground/70 hover:border-primary/60"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label className="font-body text-sm tracking-wide">Message for the couple</Label>
            <Textarea
              value={formData.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="Share your well-wishes..."
              rows={3}
              className="bg-card-foreground/5 border-card-foreground/20 text-card-foreground placeholder:text-card-foreground/40 resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body tracking-[0.2em] uppercase text-sm py-6"
          >
            {submitting ? "Sending..." : "Send RSVP"}
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default RsvpSection;
