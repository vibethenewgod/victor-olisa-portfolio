import Hero from "@/components/sections/Hero";
import OpportunityBanner from "@/components/sections/OpportunityBanner";
import WhatIDo from "@/components/sections/WhatIDo";
import SelectedWork from "@/components/sections/SelectedWork";
import Collaborations from "@/components/sections/Collaborations";
import Capabilities from "@/components/sections/Capabilities";
import Lab from "@/components/sections/Lab";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Notes from "@/components/sections/Notes";
import Contact from "@/components/sections/Contact";
import { isEnabled } from "@/data/sections";

/**
 * The homepage runs as one continuous editorial sequence, alternating between
 * the ink and paper canvases so each inversion marks a change of subject.
 *
 * Which sections appear is controlled entirely by `data/sections.ts` — the
 * numbering closes up on its own when one is switched off.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <OpportunityBanner />
      <WhatIDo />
      <SelectedWork />
      <Collaborations />
      <Capabilities />
      {isEnabled("lab") && <Lab />}
      <About />
      <Experience />
      {isEnabled("notes") && <Notes />}
      <Contact />
    </>
  );
}
