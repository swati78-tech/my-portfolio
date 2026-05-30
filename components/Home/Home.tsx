import About from "./About/About";
import Contact from "./Contact/Contact";
import Experience from "./Experience/Experience";
import Footer from "./Footer/Footer";
import Hero from "./Hero/Hero";
import Project from "./Projects/Project";
import Skills from "./Skills/Skills";

const Home = () => {
  return <div className="overflow-hidden">
    <Hero />
    <About />
    <Skills />
    {/* <Project /> */}
    <Experience />
    <Contact />
    <Footer />
  </div>;
};

export default Home;
