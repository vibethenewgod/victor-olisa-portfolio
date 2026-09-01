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

/**
 * The homepage runs as one continuous editorial sequence:
 * ink → paper → ink → paper → ink. Each inversion marks a change of subject.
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
      <Lab />
      <About />
      <Experience />
      <Notes />
      <Contact />
    </>
  );
}
