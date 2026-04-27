import { Header } from "./components/Header";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Achievements } from "./sections/Achievements";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-0 z-[100] -translate-y-16 rounded-lg border border-violet-400/50 bg-slate-950/95 px-3 py-2.5 text-sm text-white shadow-lg backdrop-blur transition focus:translate-y-4 focus:outline focus:outline-2 focus:outline-violet-400 focus:outline-offset-2"
      >
        Skip to main
      </a>
      <BackgroundEffects />
      <Header />
      <main id="main" className="relative">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
