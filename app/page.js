import Hero from "../components/Hero";
import LogoStrip from "../components/LogoStrip";
import About from "../components/About";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Awards from "../components/Awards";
import Interests from "../components/Interests";
import Footer from "../components/Footer";
import FeaturedProjects from "../components/featureProject";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className="relative bg-white">
        <LogoStrip />
        <About />
        <FeaturedProjects />
        <section className="mx-auto grid w-[80%] gap-x-17 px-4 md:grid-cols-2 md:px-0 ">
          <Education />
          <Experience />
        </section>
        <Skills />
        <section
          id="awards"
          className="mx-auto grid max-w-5xl scroll-mt-16 gap-14 px-5 py-11 md:grid-cols-2"
        >
          <Awards />
          <Interests />
        </section>
        <Footer />
      </div>
    </main>
  );
}
