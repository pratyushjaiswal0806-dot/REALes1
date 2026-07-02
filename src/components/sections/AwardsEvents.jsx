import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Compass, Shield, Users, Calendar } from 'lucide-react';
import styles from './AwardsEvents.module.css';

export const AwardsEvents = () => {
  const shouldReduceMotion = useReducedMotion();

  const achievements = [
    {
      year: '2025',
      title: 'Venice Architecture Biennale Spotlight',
      category: 'Exhibition',
      description: 'SAI was showcased in the national pavilion for our integration of natural materials, low-density zoning, and wellness architectures.',
      badge: 'Biennale Spotlight',
      icon: <Compass size={22} />,
    },
    {
      year: '2024',
      title: 'Vanguard of Architectural Curation',
      category: 'Award',
      description: 'Awarded by the International Design Association for challenging commodity real estate and holding listings to custom museum-grade audits.',
      badge: 'IDA Gold Medal',
      icon: <Award size={22} />,
    },
    {
      year: '2023',
      title: 'Global Sustainable Sanctuary Prize',
      category: 'Award',
      description: 'Recognized for the passive heating systems, circadian lighting design, and native planting guidelines implemented in the Elysian Fields project.',
      badge: 'GSSA Sustainable Win',
      icon: <Shield size={22} />,
    },
    {
      year: '2022',
      title: 'FIABCI World Prix d\'Excellence',
      category: 'Award',
      description: 'Selected as the winner in the Ultra-Luxury Residential category for Villa Serenata and its carbon-positive materials integration.',
      badge: 'FIABCI Gold Winner',
      icon: <Award size={22} />,
    },
  ];

  return (
    <section className={`${styles.section} section-padding`} id="awards-events">
      <div className="container">
        
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.label}>HONORS & EXHIBITIONS</span>
          <h2 className={styles.title}>Refinement Recognitions</h2>
          <p className={styles.description}>
            Our commitment to architectural integrity, historical value, and structural artistry, verified by global institutions.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className={styles.timelineContainer}>
          {/* Vertical central divider line */}
          <div className={styles.timelineLine} />

          {achievements.map((item, index) => {
            const isEven = index % 2 === 0;

            // Alternating sliding entrance direction
            const cardVariants = {
              initial: { 
                opacity: 0, 
                x: shouldReduceMotion ? 0 : (isEven ? -60 : 60),
                y: shouldReduceMotion ? 20 : 0
              },
              animate: { 
                opacity: 1, 
                x: 0, 
                y: 0,
                transition: { 
                  duration: 0.8, 
                  ease: [0.22, 1, 0.36, 1],
                  staggerChildren: shouldReduceMotion ? 0 : 0.15 
                } 
              }
            };

            // Badge fade in and slight scale-up from 0.95 to 1.0
            const badgeVariants = {
              initial: { opacity: 0, scale: 0.95 },
              animate: { 
                opacity: 1, 
                scale: 1,
                transition: { duration: 0.5, ease: "easeOut" }
              }
            };

            return (
              <div 
                key={index} 
                className={`${styles.timelineItem} ${isEven ? styles.leftItem : styles.rightItem}`}
              >
                {/* Center Timeline Node Dot */}
                <div className={styles.timelineDot}>
                  <div className={styles.dotInner} />
                </div>

                {/* Sliding Card Content */}
                <motion.div
                  className={styles.card}
                  variants={cardVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className={styles.cardHeader}>
                    <span className={styles.year}>
                      <Calendar size={12} className={styles.calendarIcon} />
                      {item.year}
                    </span>
                    <span className={styles.category}>{item.category}</span>
                  </div>

                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>

                  {/* Scaled-up Badge element */}
                  <motion.div 
                    className={styles.badgeContainer}
                    variants={badgeVariants}
                  >
                    <div className={styles.badgeIconWrapper}>
                      {item.icon}
                    </div>
                    <span className={styles.badgeText}>{item.badge}</span>
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default AwardsEvents;
