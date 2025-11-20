import { Hero } from "../components/hero/hero";
import { About } from "../components/about/about";
import { Experience } from "../components/experience/experience";
import { AboutV2 } from "@/components/about_v2/about-v2";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutV2 />
      <Experience />
      <About />
    </>
  );
}
