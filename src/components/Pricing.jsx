import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './Pricing.module.css';

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses just getting started with social media.',
      price: { monthly: 1200, yearly: 1200 },
      features: [
        '2 social platforms',
        '8 posts per month',
        'Community engagement',
        'Basic analytics reporting',
        'Monthly strategy call',
        'Content calendar',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Growth',
      description: 'For brands ready to scale their social presence and drive real results.',
      price: { monthly: 2800, yearly: 2520 },
      features: [
        '4 social platforms',
        '20 posts per month',
        'Community engagement',
        'Advanced analytics & insights',
        'Bi-weekly strategy calls',
        'Content calendar',
        'Story/Reels content',
        'Ad campaign management (up to $5k spend)',
        'Priority support',
      ],
      cta: 'Most Popular',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'Comprehensive social media management for established brands.',
      price: { monthly: 5500, yearly: 4950 },
      features: [
        'Unlimited platforms',
        'Unlimited posts',
        '24/7 community management',
        'Custom analytics dashboard',
        'Weekly strategy calls',
        'Dedicated account manager',
        'Video content production',
        'Ad campaign management (up to $20k spend)',
        'Influencer campaign coordination',
        'Crisis management support',
        'White-glove service',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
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
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section id="pricing" className="pricing">
      <div className="container-custom pricing-content">
        {/* Section Header */}
        <motion.div
          className="pricing-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Simple, Transparent
            <span className="gradient-text"> Pricing</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Choose a plan that fits your goals. No hidden fees, no long-term contracts.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            className="billing-toggle"
            variants={itemVariants}
          >
            <button
              className={`toggle-option ${billingPeriod === 'monthly' ? 'active' : ''}`}
              onClick={() => setBillingPeriod('monthly')}
            >
              Monthly
            </button>
            <button
              className={`toggle-option ${billingPeriod === 'yearly' ? 'active' : ''}`}
              onClick={() => setBillingPeriod('yearly')}
            >
              Yearly
              <span className="toggle-badge">Save 10%</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="pricing-grid"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`pricing-card ${plan.popular ? 'featured' : ''}`}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {plan.popular && (
                <div className="popular-badge">Most Popular</div>
              )}

              <div className="pricing-card-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>

                <div className="plan-price">
                  <span className="price-amount">${billingPeriod === 'yearly' ? plan.price.yearly : plan.price.monthly}</span>
                  <span className="price-period">/month</span>
                </div>
                {billingPeriod === 'yearly' && (
                  <div className="price-note">
                    Billed annually (${plan.price.yearly * 12}/year)
                  </div>
                )}
              </div>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                size="large"
                className="pricing-cta"
              >
                {plan.cta}
              </Button>

              <ul className="plan-features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="feature-item">
                    <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="pricing-additional"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="additional-info">
            <h3 className="additional-title">All plans include:</h3>
            <div className="additional-grid">
              <div className="additional-item">✓ No long-term contracts</div>
              <div className="additional-item">✓ Cancel anytime</div>
              <div className="additional-item">✓ Dedicated account manager</div>
              <div className="additional-item">✓ Monthly performance reports</div>
            </div>
          </div>

          <div className="pricing-contact">
            <h3 className="contact-title">Need a Custom Solution?</h3>
            <p className="contact-text">
              We can create a tailored package for your specific needs. Let's talk.
            </p>
            <Button variant="secondary" size="large">
              Contact Sales
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
