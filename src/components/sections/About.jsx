import React from 'react';
import { motion } from 'framer-motion';
import { Trees, Home, Bell, Award } from 'lucide-react';
import { useParallax } from '../../hooks/useParallax';
import { StatCard } from '../ui/StatCard';
import styles from './About.module.css';

export const About = () => {
  // Parallax on image at 0.8x speed
  const { ref: imageRef, y: imageY } = useParallax(0.2);

  const stats = [
    { icon: Trees, target: 20, label: "Harmonized Acres", suffix: "+" },
    { icon: Home, target: 50, label: "Curated Sanctuaries", suffix: "+" },
    { icon: Bell, target: 24, label: "Perpetual Patronage", suffix: "/7" },
    { icon: Award, target: 15, label: "Years of Legacy", suffix: "+" }
  ];

  return (
    <section className={`${styles.section} section-padding`} id="about">
      <div className="container">
        
        {/* Split grid */}
        <div className={styles.splitGrid}>
          {/* Image Column */}
          <div ref={imageRef} className={styles.imageColumn}>
            <div className={styles.imageWrapper}>
              <motion.img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Luxury Estate Living Area"
                className={styles.image}
                style={{ y: imageY }}
              />
            </div>
          </div>

          {/* Text Column */}
          <div className={styles.textColumn}>
            <motion.span
              className={styles.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              ABOUT SAI
            </motion.span>
            
            <motion.h2
              className={styles.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Crafting Sanctuaries of <em>Unrivaled</em> Distinction
            </motion.h2>

            <motion.p
              className={styles.paragraph}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              At SAI, we do not merely facilitate transactions; we curate modern sanctuaries. As guardians of architectural legacy and design, we believe a residence is the ultimate physical translation of one’s internal landscape—an uncompromising sanctuary designed for holistic harmony.
            </motion.p>

            <motion.p
              className={styles.paragraph}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Our portfolio is an exclusive collection of architectural poetry—rare off-market sanctuaries, structural marvels, and waterfront estates. Each property is selected through a rigorous filter of design integrity, noble materials, and generational legacy, positioning SAI at the vanguard of luxury living.
            </motion.p>
          </div>
        </div>

        {/* Stats Row */}
        <div className={styles.statsRow}>
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <StatCard
                icon={stat.icon}
                target={stat.target}
                label={stat.label}
                suffix={stat.suffix}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
