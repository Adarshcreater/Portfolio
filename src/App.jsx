import FloatingIcons from "./components/FloatingIcons";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LatestWorks from "./components/LatestWorks"; // ✅ ONLY THIS
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


export default function App() {
  return (
    <div className="relative">
      <FloatingIcons />

      <Navbar />

      <Hero />          {/* BLACK */}
      <About />         {/* WHITE */}
      <Skills />        {/* WHITE */}
      <Projects />      {/* WHITE */}
      <Contact />       {/* WHITE */}
      <Footer />        {/* DARK / OPTIONAL */}
    </div>
  );
}
