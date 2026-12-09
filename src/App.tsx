import { Briefcase, FlaskConical, History, Wrench } from "lucide-react";
import ClickSpark from "@/components/ClickSpark";
import ScrollVelocity from "@/components/ScrollVelocity";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { EMAIL, marquee } from "@/data";
import Hero from "@/sections/Hero";
import Work from "@/sections/Work";
import FinRag from "@/sections/FinRag";
import Record from "@/sections/Record";
import Toolkit from "@/sections/Toolkit";
import Contact from "@/sections/Contact";

const nav = [
  { name: "Work", link: "#work", icon: <Briefcase className="size-4" /> },
  { name: "FinRAG", link: "#finrag", icon: <FlaskConical className="size-4" /> },
  { name: "Record", link: "#record", icon: <History className="size-4" /> },
  { name: "Toolkit", link: "#toolkit", icon: <Wrench className="size-4" /> },
];

export default function App() {
  return (
    <ClickSpark sparkColor={["#5eead4", "#ffffff"]} sparkCount={10} sparkRadius={22}>
      <FloatingNav navItems={nav} cta={{ name: "Hire me", link: `mailto:${EMAIL}` }} />
      <main>
        <Hero />
        <div className="border-y border-white/10 py-6 text-neutral-700">
          <ScrollVelocity
            texts={[marquee.join("  ✦  ") + "  ✦  "]}
            velocity={40}
            fadeEdges
            className="font-serif text-4xl italic md:text-6xl"
          />
        </div>
        <Work />
        <FinRag />
        <Record />
        <Toolkit />
      </main>
      <Contact />
    </ClickSpark>
  );
}
