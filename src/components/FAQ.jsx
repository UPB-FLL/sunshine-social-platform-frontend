import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import './FAQ.module.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How long does it take to see results?',
      answer: 'Most clients see engagement improvements within 30 days. Significant growth in followers and leads typically takes 2-3 months as we refine your strategy and build momentum. We focus on sustainable growth, not quick fixes.',
    },
    {
      question: 'What platforms do you work with?',
      answer: 'We specialize in Instagram, Facebook, LinkedIn, TikTok, and Twitter/X. We recommend platforms based on where your target audience spends time, rather than trying to be everywhere at once.',
    },
    {
      question: 'Do I need to provide content or do you create everything?',
      answer: 'We can handle as much or as little as you need. Most clients provide brand assets and guidelines, then our team creates all content. Others prefer we review and enhance what they create. We\'ll discuss what works for you.',
    },
    {
      question: 'What\'s included in your monthly service?',
      answer: 'Every plan includes strategy development, content creation, posting and scheduling, community engagement, analytics reporting, and a dedicated account manager. Higher tiers include additional content volume, advertising management, and priority support.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes. We work on month-to-month agreements because we believe our results should keep you with us, not a contract. If you\'re not seeing value, we want to know so we can fix it—not lock you in.',
    },
    {
      question: 'How do you measure success?',
      answer: 'We track metrics tied to your business goals: engagement rates, follower growth, website traffic, lead generation, and conversions. Monthly reports show progress against agreed KPIs, not vanity metrics.',
    },
    {
      question: 'Do you handle paid advertising?',
      answer: 'Yes. Our team manages paid social campaigns across Meta, LinkedIn, and TikTok. We handle everything from creative and targeting to ongoing optimization and reporting. Ad spend is paid directly to the platform.',
    },
    {
      question: 'What if I need something outside your standard services?',
      answer: 'We\'re flexible. Need a one-time campaign, product launch support, or training for your internal team? Just ask. We can customize our services to fit your specific needs.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section id="faq" className="faq">
      <div className="container-custom faq-content">
        {/* Section Header */}
        <motion.div
          className="faq-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Frequently Asked
            <span className="gradient-text"> Questions</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Everything you need to know about working with Sunshine Social
          </motion.p>
        </motion.div>

        {/* FAQ Grid */}
        <motion.div
          className="faq-grid"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              variants={itemVariants}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <motion.div
                  className="faq-icon"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </motion.div>
              </div>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="faq-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="faq-cta-title">Still Have Questions?</h3>
          <p className="faq-cta-text">
            We're happy to chat about your specific needs and how we can help.
          </p>
          <Button variant="primary" size="large">
            Schedule a Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
