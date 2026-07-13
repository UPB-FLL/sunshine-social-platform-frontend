import React from "react";
// Components
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Process from '../components/Process';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import Portfolio from '../components/Portfolio';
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
      <Testimonials />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default LandingPage;
