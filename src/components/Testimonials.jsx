import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import './Testimonials.module.css';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote: "Sunshine Social transformed our online presence. Our engagement increased by 340% and we're now seeing real leads from Instagram. Best investment we've made.",
      author: "Sarah Chen",
      role: "Founder, Seaside Spa & Wellness",
      avatar: "SC",
      rating: 5,
      result: "340% engagement increase",
    },
    {
      quote: "They don't just post content—they get it. Our brand voice is finally consistent across all platforms, and our followers actually engage with what we share.",
      author: "Michael Torres",
      role: "Marketing Director, TechFlow Solutions",
      avatar: "MT",
      rating: 5,
      result: "Consistent brand across 5 platforms",
    },
    {
      quote: "We've tried multiple agencies. Sunshine is the first one that actually delivers measurable results. Our social-driven revenue is up 150% in 6 months.",
      author: "Emily Watson",
      role: "CEO, StyleHub Fashion",
      avatar: "EW",
      rating: 5,
      result: "150% revenue increase from social",
    },
    {
      quote: "Their content creation is next-level. Our Reels regularly get 50K+ views and we've built a real community, not just follower counts.",
      author: "David Park",
      role: "Owner, The Local Table",
      avatar: "DP",
      rating: 5,
      result: "50K+ average Reels views",
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -50 },
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  const [direction, setDirection] = useState(0);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    if (newDirection === 1) {
      nextTestimonial();
    } else {
      prevTestimonial();
    }
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container-custom testimonials-content">
        {/* Section Header */}
        <motion.div
          className="testimonials-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Client
            <span className="gradient-text"> Success</span>
            Stories
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Hear from brands that have transformed their social presence with Sunshine Social
          </motion.p>
        </motion.div>

        {/* Featured Testimonial Carousel */}
        <motion.div
          className="testimonials-carousel"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="carousel-viewport">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="testimonial-card-featured"
              >
                <div className="testimonial-quote">
                  <svg className="quote-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="quote-text">{testimonials[activeIndex].quote}</p>
                </div>

                <div className="testimonial-author">
                  <div className="author-avatar">{testimonials[activeIndex].avatar}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonials[activeIndex].author}</div>
                    <div className="author-role">{testimonials[activeIndex].role}</div>
                  </div>
                  <div className="testimonial-rating">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <span key={i} className="rating-star">★</span>
                    ))}
                  </div>
                </div>

                <div className="testimonial-result">
                  <span className="result-label">Result:</span>
                  <span className="result-value">{testimonials[activeIndex].result}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="carousel-controls">
            <button
              onClick={() => paginate(-1)}
              className="carousel-nav"
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="carousel-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => {
                    setDirection(index > activeIndex ? 1 : -1);
                    setActiveIndex(index);
                  }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="carousel-nav"
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Additional Testimonials Grid */}
        <motion.div
          className="testimonials-grid"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.filter((_, i) => i !== activeIndex).map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              className="testimonial-card-small"
              variants={itemVariants}
              whileHover={{ y: -4 }}
            >
              <div className="small-quote">"{testimonial.quote.substring(0, 100)}..."</div>
              <div className="small-author">
                <span className="small-avatar">{testimonial.avatar}</span>
                <div>
                  <div className="small-name">{testimonial.author}</div>
                  <div className="small-role">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="testimonials-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="testimonials-cta-title">Ready to Be Our Next Success Story?</h3>
          <Button variant="primary" size="large">
            Get Your Free Strategy Session
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
