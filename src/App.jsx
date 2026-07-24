import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SpaceStats from "./components/SpaceStats";
import PlanetSection from "./components/PlanetSection";
import SpaceGallery from "./components/SpaceGallery";
import MissionSection from "./components/MissionSection";
import Footer from "./components/Footer";
import StarBackground from "./components/StarBackground";
import NasaGallery from "./components/NasaGallery";
function App() {
  return (
    <>
     <StarBackground />
      <Navbar />

      <Hero />

      <SpaceStats />

      <PlanetSection />

      <SpaceGallery />

      <MissionSection />

      <Footer />

      <NasaGallery />

      
    </>
  );
}

export default App;