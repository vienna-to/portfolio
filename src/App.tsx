import Navbar from './components/layout/Navbar';
import FloatingContactCTA from './components/layout/FloatingContactCTA';
import HeroSection from './components/sections/HeroSection';
import DesignWorkSection from './components/sections/DesignWorkSection';
import CampaignsSection from './components/sections/CampaignsSection';
import ExperienceSection from './components/sections/ExperienceSection';
import WhyMeSection from './components/sections/WhyMeSection';
import ContactSection from './components/sections/ContactSection';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper text-ink">
        <HeroSection />
        <DesignWorkSection />
        <CampaignsSection />
        <ExperienceSection />
        <WhyMeSection />
        <ContactSection />
      </main>
      <FloatingContactCTA />
    </>
  );
}
