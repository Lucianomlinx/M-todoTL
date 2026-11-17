import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Method } from "./components/Method";
import { Services } from "./components/Services";
import { Results } from "./components/Results";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-sand-50">
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <About />
        <Method />
        <Services />
        <Results />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
