import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "@/lib/utils";

// Adapted from Aceternity UI's Floating Navbar: stays visible after the hero, hides while scrolling down.
export const FloatingNav = ({
  navItems,
  cta,
  className,
}: {
  navItems: { name: string; link: string; icon?: React.ReactNode }[];
  cta: { name: string; link: string };
  className?: string;
}) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (current) => {
    const prev = scrollY.getPrevious() ?? 0;
    setVisible(current < 80 || current < prev);
  });

  return (
    <motion.nav
      aria-label="Sections"
      initial={{ opacity: 0, y: -100 }}
      animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className={cn("fixed inset-x-0 top-5 z-[5000] mx-auto flex max-w-fit items-center justify-center", className)}
    >
      <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/50 py-1.5 pr-1.5 pl-2 shadow-lg shadow-black/40 backdrop-blur-md">
        {navItems.map((item) => (
          <a
            key={item.link}
            href={item.link}
            className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white sm:px-4"
          >
            <span className="block sm:hidden">{item.icon}</span>
            <span className="hidden sm:block">{item.name}</span>
          </a>
        ))}
        <div className="mx-1 h-5 w-px bg-white/10" />
        <a
          href={cta.link}
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-neutral-200"
        >
          {cta.name}
        </a>
      </div>
    </motion.nav>
  );
};
