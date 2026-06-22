import "./index.css";

import "./styles/layout.css";
import "./styles/about.css";
import "./styles/skills.css";
import "./styles/career.css";
import "./styles/works.css";

import Sidebar from "./components/Sidebar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Languages from "./components/Languages";
import Career from "./components/Career";
import Works from "./components/Works";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Languages />
        <Career />
        <Works />
        <Footer />
      </main>
    </div>
  );
}

export default App;