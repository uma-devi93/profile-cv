import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-blue-900 text-white">

      <Navbar />

      <section id="home" className="min-h-screen flex items-center justify-center">
        <Home />
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center">
        <About />
      </section>

      <section id="skills" className="min-h-screen flex items-center justify-center">
        <Skills />
      </section>

      <section id="projects" className="min-h-screen flex items-center justify-center">
        <Projects />
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center">
        <Contact />
      </section>
      <section id="Footer" className="min-h-screen flex items-center justify-center">
        <Footer />
      </section>

    </div>
  );
}

export default App;