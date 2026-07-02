import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useParallax } from '../../hooks/useParallax';
import styles from './Hero.module.css';

export const Hero = () => {
  const { ref, y } = useParallax(0.3);
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const revealVariants = {
    initial: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 40 
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94], // 0.6s ease-out
      },
    },
  };

  return (
    <section ref={ref} className={styles.heroSection}>
      {/* Full-screen Background with slow-panning & parallax */}
      <div className={styles.bgWrapper}>
        <motion.div 
          className={styles.parallaxContainer} 
          style={{ y: shouldReduceMotion ? 0 : y }}
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=2000&h=1200&fit=crop"
            alt="Luxury Residence Landscape"
            className={styles.bgImage}
          />
        </motion.div>
        <div className={styles.overlay} />
      </div>

      {/* Brand logo & tagline staggered reveal */}
      <motion.div
        className={styles.contentContainer}
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        <motion.h1 className={styles.logoText} variants={revealVariants}>
          SAI
        </motion.h1>
        
        <motion.h2 className={styles.tagline} variants={revealVariants}>
          HOLISTIC LUXURY IN PERFECT HARMONY
        </motion.h2>

        <motion.p className={styles.description} variants={revealVariants}>
          Welcome to Sai Residence, where timeless design, wellness-focused living, and cultural enrichment converge to create an unparalleled sanctuary of elegance and serenity.
        </motion.p>
      </motion.div>

      {/* Subtle animated pulsing chevron scroll-down indicator */}
      <motion.div 
        className={styles.scrollIndicator}
        animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
        transition={{ 
          repeat: Infinity, 
          duration: 1.8, 
          ease: "easeInOut" 
        }}
      >
        <span className={styles.scrollText}>SCROLL</span>
        <ChevronDown size={20} className={styles.chevronIcon} />
      </motion.div>
    </section>
  );
};

export default Hero;
