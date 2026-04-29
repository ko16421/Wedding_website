import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import SectionDivider from "./SectionDivider";

const RsvpSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "",
    guests: "1",
    meal: "",
    dietary: "",
    parking: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your RSVP!", {
      description: "We've received your response and can't wait to celebrate with you.",
    });
    setFormData({ name: "", email: "", attending: "", guests: "1", meal: "", dietary: "", parking: "", message: "" });
  };

  const update = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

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
          <p className="text-muted-foreground font-body tracking-wide">
            Kindly respond by 1st May 2026
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-card rounded-lg p-8 md:p-10 border border-border space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="font-body text-sm tracking-wide">Full Name *</Label>
              <Input
                required
                value={formData.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                className="bg-background border-border"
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
                className="bg-background border-border"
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
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {formData.attending === "Joyfully accepts" && (
            <>
              <p className="font-body text-sm text-muted-foreground italic">
                If we have invited one of your loved ones, please ask them to complete this form separately so they can register their meal preferences.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-body text-sm tracking-wide">Number of Guests</Label>
                  <Input
                    type="number"
                    min="1"
                    max="5"
                    value={formData.guests}
                    onChange={(e) => update("guests", e.target.value)}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-body text-sm tracking-wide">Meal Preference *</Label>
                  <div className="flex flex-col gap-2">
                    {["Meat", "Fish", "Vegetarian", "Vegan"].map((meal) => (
                      <button
                        key={meal}
                        type="button"
                        onClick={() => update("meal", meal)}
                        className={`py-2 px-4 rounded-md border text-sm font-body text-left transition-all duration-300 ${
                          formData.meal === meal
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:border-primary/50"
                        }`}
                      >
                        {meal}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-body text-sm tracking-wide">
                  Dietary Requirements or Allergies
                </Label>
                <Input
                  value={formData.dietary}
                  onChange={(e) => update("dietary", e.target.value)}
                  placeholder="Please let us know of any dietary needs"
                  className="bg-background border-border"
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
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50"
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
              className="bg-background border-border resize-none"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body tracking-[0.15em] uppercase text-sm py-6"
          >
            Send RSVP
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default RsvpSection;
