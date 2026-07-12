import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from './Button';
import './Hero.module.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const y3 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section id="hero" className="hero">
      {/* Animated gradient background */}
      <motion.div
        className="hero-gradient"
        style={{
          y: y1,
          opacity,
        }}
      />

      {/* Grain texture overlay */}
      <div className="hero-grain" />

      {/* Floating sun ray elements */}
      <motion.div
        className="sun-ray sun-ray-1"
        style={{ y: y2 }}
      />
      <motion.div
        className="sun-ray sun-ray-2"
        style={{ y: y3 }}
      />
      <motion.div
        className="sun-ray sun-ray-3"
        style={{ y: useTransform(scrollY, [0, 500], [0, -80]) }}
      />

      {/* Content */}
      <div className="container-custom hero-content">
        <motion.div
          className="hero-text"
          variants={containerVariants}
          initial="initial"
          animate="animate"
        >
          <motion.h1
            className="hero-title"
            variants={itemVariants}
          >
            Your Brand,
            <br />
            <span className="gradient-text">Radiating</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            variants={itemVariants}
          >
            Social media marketing that makes your business shine.
            We craft strategies, content, and campaigns that turn
            followers into customers.
          </motion.p>

          <motion.div
            className="hero-ctas"
            variants={itemVariants}
          >
            <Button
              variant="primary"
              size="large"
              onClick={(e) => scrollToSection(e, '#contact')}
            >
              Get Your Free Social Media Audit
            </Button>
            <Button
              variant="outline"
              size="large"
              onClick={(e) => scrollToSection(e, '#portfolio')}
              className="ml-4"
            >
              See Our Work
            </Button>
          </motion.div>

          {/* Social proof bar */}
          <motion.div
            className="social-proof"
            variants={itemVariants}
          >
            <p className="social-proof-text">Trusted by growth-focused brands</p>
            <div className="social-proof-logos">
              {/* Placeholder logos - replace with real client logos */}
              <div className="client-logo">Brand 1</div>
              <div className="client-logo">Brand 2</div>
              <div className="client-logo">Brand 3</div>
              <div className="client-logo">Brand 4</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
