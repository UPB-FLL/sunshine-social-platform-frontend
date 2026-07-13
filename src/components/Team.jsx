import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import './Team.module.css';

const Team = () => {
  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & CEO',
      bio: '15+ years in digital marketing. Previously led social at two Fortune 500 brands. Passionate about authentic storytelling that drives results.',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      initials: 'SM',
      social: {
        linkedin: '#',
        twitter: '#',
      },
    },
    {
      name: 'David Chen',
      role: 'Creative Director',
      bio: 'Award-winning designer turned social strategist. Creates content that stops the scroll and starts conversations.',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      initials: 'DC',
      social: {
        linkedin: '#',
        twitter: '#',
      },
    },
    {
      name: 'Maya Rodriguez',
      role: 'Head of Community',
      bio: 'Built communities of 1M+ followers. Expert at turning followers into brand advocates through genuine engagement.',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      initials: 'MR',
      social: {
        linkedin: '#',
        twitter: '#',
      },
    },
    {
      name: 'James Park',
      role: 'Growth Strategist',
      bio: 'Data-driven marketer who loves turning analytics into actionable insights. Former performance marketing lead at multiple startups.',
      image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      initials: 'JP',
      social: {
        linkedin: '#',
        twitter: '#',
      },
    },
    {
      name: 'Emma Thompson',
      role: 'Content Lead',
      bio: 'Journalist turned content creator. Specializes in crafting narratives that resonate across platforms and drive engagement.',
      image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      initials: 'ET',
      social: {
        linkedin: '#',
        twitter: '#',
      },
    },
    {
      name: 'Alex Kumar',
      role: 'Paid Ads Specialist',
      bio: 'Managed $5M+ in ad spend across Meta, TikTok, and LinkedIn. Expert at scaling profitable campaigns while maintaining efficiency.',
      image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      initials: 'AK',
      social: {
        linkedin: '#',
        twitter: '#',
      },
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
    <section id="team" className="team">
      <div className="container-custom team-content">
        {/* Section Header */}
        <motion.div
          className="team-header"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Meet the
            <span className="gradient-text"> Team</span>
          </motion.h2>
          <motion.p className="section-subtitle" variants={itemVariants}>
            Experienced creatives and strategists who are passionate about making your brand shine
          </motion.p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="team-grid"
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              className="team-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {/* Member Image/Avatar */}
              <div className="member-image" style={{ background: member.image }}>
                <div className="member-initials">{member.initials}</div>
              </div>

              {/* Member Info */}
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-bio">{member.bio}</p>

                {/* Social Links */}
                <div className="member-social">
                  <a
                    href={member.social.linkedin}
                    className="social-link"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a
                    href={member.social.twitter}
                    className="social-link"
                    aria-label={`${member.name} Twitter`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Join Team CTA */}
        <motion.div
          className="team-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="team-cta-title">Want to Join Our Team?</h3>
          <p className="team-cta-text">
            We're always looking for talented people who are passionate about social media.
          </p>
          <Button variant="primary" size="large">
            View Open Positions
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
