import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import './Portfolio.module.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Work' },
    { id: 'social', label: 'Social Media' },
    { id: 'branding', label: 'Branding' },
    { id: 'content', label: 'Content Creation' },
  ];

  const projects = [
    {
      id: 1,
      category: 'social',
      title: 'Coastal Wellness Campaign',
      client: 'Seaside Spa & Wellness',
      description: 'Increased Instagram following by 340% and engagement by 280% through curated wellness content and strategic hashtag campaigns.',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      results: ['340% follower growth', '280% engagement increase', '50+ UGC posts monthly'],
    },
    {
      id: 2,
      category: 'branding',
      title: 'Tech Startup Launch',
      client: 'NovaTech Solutions',
      description: 'Complete social branding for Series A startup. Developed brand voice, visual identity, and launch campaign across LinkedIn and Twitter.',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      results: ['5K launch day followers', 'Featured in TechCrunch', '20% demo conversion'],
    },
    {
      id: 3,
      category: 'content',
      title: 'E-commerce Social Content',
      client: 'StyleHub Fashion',
      description: 'Daily Instagram Reels, Stories, and feed content driving traffic and sales for fashion retailer.',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      results: ['150K monthly Reels views', '45% traffic from social', '2.5M impressions'],
    },
    {
      id: 4,
      category: 'social',
      title: 'Restaurant Social Revitalization',
      client: 'The Local Table',
      description: 'Transformed social presence for farm-to-table restaurant with behind-the-scenes content and community engagement.',
      image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      results: ['200% reservation increase', '12K local followers', 'Viral TikTok series'],
    },
    {
      id: 5,
      category: 'branding',
      title: 'Fitness Influencer Brand',
      client: 'FitLife Coach',
      description: 'Personal branding and content strategy for fitness coach building online coaching business.',
      image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      results: ['100K+ Instagram followers', '6-figure coaching revenue', 'Brand partnerships'],
    },
    {
      id: 6,
      category: 'content',
      title: 'B2B LinkedIn Strategy',
      client: 'Enterprise Software Co',
      description: 'Thought leadership content and employee advocacy program for B2B SaaS company.',
      image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      results: ['300% LinkedIn growth', '50+ employee advocates', 'Qualified lead pipeline'],
    },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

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
    exit: { opacity: 0, scale: 0.9 },
  };

  return (
    <section id="portfolio" className="portfolio">
      <div className="container-custom portfolio-content">
        {/* Section Header */}
        <motion.div
          className="portfolio-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Work That
            <span className="gradient-text"> Speaks</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Real results for real brands. See how we've helped businesses grow their
            social presence and achieve their goals.
          </motion.p>

          {/* Filter Buttons */}
          <motion.div
            className="portfolio-filters"
            variants={itemVariants}
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-button ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="portfolio-grid"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="portfolio-card"
                variants={itemVariants}
                layout
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                {/* Project Image/Preview */}
                <div
                  className="portfolio-image"
                  style={{ background: project.image }}
                >
                  <div className="portfolio-overlay">
                    <Button variant="primary" size="small">
                      View Case Study
                    </Button>
                  </div>
                </div>

                {/* Project Content */}
                <div className="portfolio-content-inner">
                  <div className="portfolio-category">
                    {filters.find((f) => f.id === project.category)?.label}
                  </div>
                  <h3 className="portfolio-title">{project.title}</h3>
                  <p className="portfolio-client">{project.client}</p>
                  <p className="portfolio-description">{project.description}</p>

                  {/* Results */}
                  <div className="portfolio-results">
                    {project.results.map((result, idx) => (
                      <div key={idx} className="result-item">
                        <span className="result-bullet">•</span>
                        {result}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="portfolio-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="portfolio-cta-title">Let's Add Your Success Story</h3>
          <p className="portfolio-cta-text">
            Every brand has a unique journey. Let's create yours together.
          </p>
          <Button variant="primary" size="large">
            Start Your Project
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
