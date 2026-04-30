import { useState, useEffect } from "react";

const navItems = [
  { label: "Our Day", href: "#our-day" },
  { label: "Venue", href: "#venue" },
  { label: "RSVP", href: "#rsvp" },
  { label: "Gifts", href: "#gifts" },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto flex items-center justify-center gap-8 md:gap-12 text-secondary">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm tracking-[0.2em] uppercase font-body text-foreground/70 hover:text-primary transition-colors duration-300"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
