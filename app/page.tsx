import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Marquee from "@/components/Marquee";
import Snapshot from "@/components/Snapshot";
import HorizontalWork from "@/components/HorizontalWork";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Motion from "@/components/Motion";

import { HeroCanvas, Conveyor } from "@/components/CanvasLoaders";

export default function Page() {
  return (
    <>
      <Loader />
      <HeroCanvas />
      <Motion />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Marquee />
        <Snapshot />
        <HorizontalWork />
        <Conveyor />
        <Services />
        <About />
      </main>
      <Contact />
    </>
  );
}
