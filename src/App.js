import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import Workshop from "./components/Workshop";
import Certificates from "./components/Certificates"; 
import Contact from "./components/Contact";// ✅ Import Certificates
import VideoBackground from "./components/VideoBackground";

function App() {
  return (
    <div className="container">
      <VideoBackground />
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Workshop />
      <Certificates />
      <Contact />   
      <Footer />
    </div>
  );
}

export default App;
