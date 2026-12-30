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
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import ScrollIndicators from "@/components/animations/ScrollIndicators";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ScrollReveal><About /></ScrollReveal>
      <ScrollReveal><Skills /></ScrollReveal>
      <ScrollReveal><Experience /></ScrollReveal>
      <ScrollReveal><Projects /></ScrollReveal>
      <ScrollReveal><LinkedInPresence /></ScrollReveal>
      <ScrollReveal><ImpactAndMilestones /></ScrollReveal>
      <ScrollReveal><Community /></ScrollReveal>
      <ScrollReveal><Achievements /></ScrollReveal>
      <ScrollReveal><Articles /></ScrollReveal>
      <ScrollReveal><Education /></ScrollReveal>
      <ScrollReveal><Contact /></ScrollReveal>
      <ScrollReveal distance={28} scale={false}><Footer /></ScrollReveal>
      <ScrollIndicators />
    </main>
  );
};

export default Index;
