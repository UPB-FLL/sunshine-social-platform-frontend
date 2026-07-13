import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './Process.module.css';

const Process = () => {
  const steps = [
    {
      number: '01',
      icon: (
        <svg className="step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
      title: 'Discovery Call',
      description: 'We start with a free 30-minute call to understand your brand, goals, and current social presence. No pitch, just listening.',
      duration: '30 min',
      color: '#FF6B35',
    },
    {
      number: '02',
      icon: (
        <svg className="step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      title: 'Custom Strategy',
      description: 'Within 48 hours, you\'ll receive a tailored social media strategy with platform recommendations, content pillars, and posting schedule.',
      duration: '48 hours',
      color: '#FF4D8B',
    },
    {
      number: '03',
      icon: (
        <svg className="step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      ),
      title: 'Content Creation',
      description: 'Our creative team produces eye-catching graphics, engaging captions, and platform-optimized content that aligns with your brand.',
      duration: 'Ongoing',
      color: '#667eea',
    },
    {
      number: '04',
      icon: (
        <svg className="step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      title: 'Launch & Optimize',
      description: 'We launch your campaigns, monitor performance in real-time, and continuously optimize based on data to maximize results.',
      duration: 'Weekly',
      color: '#06b6d4',
    },
    {
      number: '05',
      icon: (
        <svg className="step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: 'Scale & Grow',
      description: 'As we identify what works, we scale successful campaigns and expand your reach while you focus on running your business.',
      duration: 'Monthly',
      color: '#10b981',
    },
  ];

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="process" className="process">
      <div className="container-custom process-content">
        {/* Section Header */}
        <motion.div
          className="process-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            How We
            <span className="gradient-text"> Work</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            A simple, transparent process that turns your social media into a growth engine
          </motion.p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          className="process-steps"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="process-step"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {/* Connector Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="step-connector" />
              )}

              {/* Step Number Badge */}
              <div
                className="step-number"
                style={{ background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}dd 100%)` }}
              >
                {step.number}
              </div>

              {/* Icon */}
              <div
                className="step-icon-wrapper"
                style={{ color: step.color }}
              >
                {step.icon}
              </div>

              {/* Content */}
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>

              {/* Duration Badge */}
              <div className="step-duration">
                <span className="duration-icon">⏱</span>
                {step.duration}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* What You Get */}
        <motion.div
          className="process-outcomes"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="outcomes-title">What You'll Get</h3>
          <div className="outcomes-grid">
            <div className="outcome-item">
              <div className="outcome-icon">📊</div>
              <div className="outcome-text">Monthly performance reports with actionable insights</div>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">🎯</div>
              <div className="outcome-text">Clear KPIs and goals tied to business outcomes</div>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">💬</div>
              <div className="outcome-text">Dedicated account manager for ongoing communication</div>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">🚀</div>
              <div className="outcome-text">Scalable campaigns that grow with your business</div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="process-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="process-cta-title">Ready to Get Started?</h3>
          <p className="process-cta-text">
            Your first step is a free discovery call. No pressure, no obligation—just a conversation about your goals.
          </p>
          <Button variant="primary" size="large">
            Schedule Your Free Call
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
