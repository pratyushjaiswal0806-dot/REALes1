import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Award, Compass, Shield, Users } from 'lucide-react';
import { values } from '../data/values';
import { agents } from '../data/agents';
import { ValueCard } from '../components/ui/ValueCard';
import { AgentCard } from '../components/ui/AgentCard';
import { AgentModal } from '../components/modals/AgentModal';
import styles from './AboutPage.module.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

export const AboutPage = () => {
  const [selectedAgent, setSelectedAgent] = useState(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const milestones = [
    {
      year: '2008',
      title: 'Our Foundation',
      description: 'Sai Properties was established with a singular vision: to challenge the commodity real estate market by focusing exclusively on architectural merit and bespoke services.',
    },
    {
      year: '2012',
      title: 'First Major Coastal Estate',
      description: 'We successfully designed and sold out our first major exclusive beachfront estate, setting new standards for low-density coastal development.',
    },
    {
      year: '2016',
      title: '100th Luxury Property Sold',
      description: 'Marking a milestone of 100 high-end properties sold, establishing Sai Properties as a primary advisor for international high-net-worth buyers.',
    },
    {
      year: '2020',
      title: 'Commercial Advisory Launch',
      description: 'Expanded our operations to provide corporate offices and commercial real estate solutions, offering integrated transaction and investment advisory.',
    },
    {
      year: '2024',
      title: '500+ Luxury Transactions Completed',
      description: 'Successfully reached over half a billion dollars in transaction value, cementing our legacy as the island’s premium real estate house.',
    },
  ];

  const certifications = [
    { name: 'RICS Certified', body: 'Royal Institution of Chartered Surveyors' },
    { name: 'FIABCI Member', body: 'International Real Estate Federation' },
    { name: 'MCCI Council', body: 'Chamber of Commerce & Industry' },
    { name: 'LEED Advisor', body: 'Green Building Association' },
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="page-transition-wrapper"
    >
      {/* Page Header */}
      <div className={styles.headerBanner}>
        <div className="container">
          <div className={styles.breadcrumbs}>
            <a href="/" className={styles.breadcrumbLink} data-cursor="pointer">
              Home
            </a>
            <ChevronRight size={12} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbActive}>About Us</span>
          </div>

          <h1 className={styles.pageTitle}>Our Story & Vision</h1>
          <p className={styles.pageSubtitle}>
            Dedicated to architectural merit, uncompromising discretion, and the curation of unique sanctuaries.
          </p>
        </div>
      </div>

      {/* Section 1: Story split */}
      <section className={`${styles.storySection} section-padding`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyTextColumn}>
              <span className={styles.sectionLabel}>The Legacy</span>
              <h2 className={styles.sectionTitle}>Fourteen Years of Curation</h2>
              <p className={styles.storyParagraph}>
                Sai Properties was built upon a passion for architecture and a refusal of the ordinary. Founded in 2008 by a group of designers and investment advisors, we sought to redefine property brokerage as an architectural advisory rather than a mere sales mechanism.
              </p>
              <p className={styles.storyParagraph}>
                We believe that the spaces we occupy shape our thoughts, our relationships, and our legacies. This is why we hold our listings to an exhaustive design vetting standard. If a property does not represent architectural integrity or durable craftsmanship, it simply does not enter our portfolio.
              </p>
              <p className={styles.storyParagraph}>
                Today, we serve a global clientele of developers, investors, and homeowners. We provide a highly confidential, concierge-style service, managing transfers, tax structures, and design consultations from beginning to close.
              </p>
            </div>
            <div className={styles.storyImageColumn}>
              <div className={styles.storyImageContainer}>
                <img
                  src="https://picsum.photos/seed/story_img/800/1000"
                  alt="Modern architectural structure"
                  className={styles.storyImage}
                />
                <div className={styles.storyImageOverlay} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Milestones timeline */}
      <section className={`${styles.timelineSection} section-padding`}>
        <div className="container">
          <div className={styles.timelineHeader}>
            <span className={styles.sectionLabel}>Our History</span>
            <h2 className={styles.sectionTitle}>Key Milestones</h2>
          </div>

          <div className={styles.timeline}>
            {/* Center line */}
            <div className={styles.timelineLine} />

            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.year}
                  className={`${styles.timelineItem} ${isEven ? styles.leftItem : styles.rightItem}`}
                >
                  {/* Timeline dot */}
                  <div className={styles.timelineDot}>
                    <div className={styles.innerDot} />
                  </div>

                  {/* Card Content */}
                  <motion.div
                    className={styles.timelineCard}
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className={styles.timelineYear}>{item.year}</span>
                    <h3 className={styles.timelineCardTitle}>{item.title}</h3>
                    <p className={styles.timelineCardDesc}>{item.description}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Values */}
      <section className={`${styles.valuesSection} section-padding`}>
        <div className="container">
          <div className={styles.valuesHeader}>
            <span className={styles.sectionLabel}>Core Values</span>
            <h2 className={styles.sectionTitle}>Our Founding Philosophies</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((val, index) => (
              <ValueCard key={val.id} value={val} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Team Grid */}
      <section className={`${styles.teamSection} section-padding`}>
        <div className="container">
          <div className={styles.teamHeader}>
            <span className={styles.sectionLabel}>The Advisory</span>
            <h2 className={styles.sectionTitle}>Meet Our Leadership</h2>
            <p className={styles.teamSubtitle}>
              Our experts coordinate high-level acquisitions, portfolio structuring, and legal compliance.
            </p>
          </div>
          <div className={styles.teamGrid}>
            {agents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                onViewDetails={setSelectedAgent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Certifications & Logos */}
      <section className={`${styles.certsSection} section-padding`}>
        <div className="container">
          <div className={styles.certsHeader}>
            <span className={styles.sectionLabel}>Credentials</span>
            <h3 className={styles.certsTitle}>Accredited & Affiliated</h3>
          </div>
          <div className={styles.certsGrid}>
            {certifications.map((cert) => (
              <div key={cert.name} className={styles.certCard}>
                <Award className={styles.certIcon} size={28} />
                <h4 className={styles.certName}>{cert.name}</h4>
                <span className={styles.certBody}>{cert.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Modal */}
      <AnimatePresence>
        {selectedAgent && (
          <AgentModal
            agent={selectedAgent}
            onClose={() => setSelectedAgent(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AboutPage;
