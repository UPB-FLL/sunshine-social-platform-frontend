import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Services',
      links: [
        { name: 'Social Strategy', href: '#services' },
        { name: 'Content Creation', href: '#services' },
        { name: 'Community Management', href: '#services' },
        { name: 'Paid Advertising', href: '#services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Our Work', href: '#portfolio' },
        { name: 'Careers', href: '#' },
        { name: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', href: '#' },
        { name: 'Case Studies', href: '#portfolio' },
        { name: 'Free Audit', href: '#contact' },
        { name: 'FAQ', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Instagram', href: '#', icon: '📸' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'Twitter', href: '#', icon: '🐦' },
    { name: 'TikTok', href: '#', icon: '🎵' },
    { name: 'Facebook', href: '#', icon: '👍' },
  ];

  const scrollToSection = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="footer">
      <div className="container-custom footer-content">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Section */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="footer-brand-name">Sunshine Social</h3>
            <p className="footer-brand-tagline">
              Social media marketing that makes your brand shine.
            </p>

            {/* Social Links */}
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="footer-social-link"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="footer-newsletter">
              <p className="footer-newsletter-text">
                Get social media tips in your inbox
              </p>
              <div className="footer-newsletter-form">
                <input
                  type="email"
                  placeholder="Your email"
                  className="footer-newsletter-input"
                />
                <Button variant="primary" size="small" className="footer-newsletter-button">
                  Join
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Footer Links Sections */}
          <motion.div
            className="footer-links-sections"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {footerSections.map((section, index) => (
              <div key={index} className="footer-links-section">
                <h4 className="footer-links-title">{section.title}</h4>
                <ul className="footer-links-list">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="footer-link"
                        onClick={(e) => scrollToSection(e, link.href)}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} Sunshine Social. All rights reserved.
            </p>

            <div className="footer-legal">
              <a href="/privacy" className="footer-legal-link">Privacy Policy</a>
              <span className="footer-legal-separator">•</span>
              <a href="/terms" className="footer-legal-link">Terms of Service</a>
              <span className="footer-legal-separator">•</span>
              <a href="/cookies" className="footer-legal-link">Cookie Policy</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
