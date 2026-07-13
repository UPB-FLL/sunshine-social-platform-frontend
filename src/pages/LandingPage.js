import React from "react";
// Components
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import About from '../components/About';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Portfolio from '../components/Portfolio';
import FAQ from '../components/FAQ';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function LandingPage() {
  return (
    <div className="LandingPage">
      <Navigation />
      <Hero />
      <Services />
      <Process />
      <About />
      <Team />
      <Testimonials />
      <Portfolio />
      <FAQ />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}

export default LandingPage;
