import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Articles from "@/components/Articles";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Community, ImpactAndMilestones, LinkedInPresence } from "@/components/BrandPresence";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <LinkedInPresence />
      <ImpactAndMilestones />
      <Community />
      <Achievements />
      <Articles />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
