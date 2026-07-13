import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './About.module.css';

const About = () => {
  const values = [
    {
      icon: (
        <svg className="value-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: 'Strategic First',
      description: 'Every post, campaign, and strategy starts with your business goals. We don\'t do vanity metrics—we do results that matter.',
    },
    {
      icon: (
        <svg className="value-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      title: 'Transparent Always',
      description: 'No hidden agendas, no bought followers, no confusing reports. Just clear communication and honest work you can trust.',
    },
    {
      icon: (
        <svg className="value-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      title: 'Creativity Meets Data',
      description: 'We blend eye-catching creative with data-driven insights. Beautiful content that performs—that\'s our sweet spot.',
    },
  ];

  const stats = [
    { value: '150+', label: 'Brands Managed' },
    { value: '2.5M+', label: 'Followers Grown' },
    { value: '340%', label: 'Avg Engagement Increase' },
    { value: '98%', label: 'Client Retention' },
  ];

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
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="about">
      <div className="container-custom about-content">
        {/* Section Header */}
        <motion.div
          className="about-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            More Than Just
            <span className="gradient-text"> Posts</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            We're your partner in building a social presence that drives real business growth
          </motion.p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          className="about-story"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="about-story-content" variants={itemVariants}>
            <h3 className="about-story-title">Our Story</h3>
            <p className="about-story-text">
              Sunshine Social started with a simple observation: too many businesses were treating
              social media like an afterthought—posting sporadically, chasing vanity metrics, and
              wondering why their efforts weren't translating into growth.
            </p>
            <p className="about-story-text">
              We knew there was a better way. A way to combine strategic thinking, creative excellence,
              and genuine community building to turn social media into a powerful business driver.
            </p>
            <p className="about-story-text">
              Today, we help brands across industries find their voice, connect with their audiences,
              and achieve measurable results on social media. No cookie-cutter campaigns—just
              thoughtful, effective work that makes our clients shine.
            </p>
          </motion.div>

          <motion.div className="about-story-visual" variants={itemVariants}>
            <div className="story-image-placeholder">
              <div className="story-gradient-1" />
              <div className="story-gradient-2" />
              <div className="story-content">
                <p className="story-quote">"Social media done right."</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="about-stats"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              variants={itemVariants}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Grid */}
        <motion.div
          className="about-values"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h3 className="values-title" variants={itemVariants}>
            How We Work
          </motion.h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div className="value-icon-wrapper">{value.icon}</div>
                <h4 className="value-title">{value.title}</h4>
                <p className="value-description">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="about-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="about-cta-title">Ready to Work Together?</h3>
          <p className="about-cta-text">
            Let's chat about how we can help your brand shine on social media.
          </p>
          <Button variant="primary" size="large">
            Schedule a Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
