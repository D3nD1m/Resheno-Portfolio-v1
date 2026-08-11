import Header from "./components/Header";
import Hero from "./components/Hero";
import Value from "./components/Value";
import Projects from "./components/Projects";
import BotCase from "./components/BotCase";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <Hero />
        <Value />
        <Projects />
        <BotCase />
        <Services />
        <Process />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
