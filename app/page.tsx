import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Menu from "./Components/Menu";
import Contact from "./Components/Contact";
import LocationSection from "./Components/Location";


export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero/>
        <About/>
        <Services/>
        <Menu/>
        <Contact/>
        <LocationSection/>
        
        
        
        {/* Your homepage sections */}
      </main>
      <Footer/>
    </>
  );
}