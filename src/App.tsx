import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <>
      <NavBar />
      <main className="w-full">
        <Hero />
        <div className="relative z-[1] bg-[#111111]">
          <About />
          <Projects />
          <Experience />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;

