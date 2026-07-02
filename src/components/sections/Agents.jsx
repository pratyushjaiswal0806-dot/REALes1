import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import styles from './Agents.module.css';

export const Agents = () => {
  const shouldReduceMotion = useReducedMotion();
  const spotlightRef = useRef(null);

  // Parallax scroll on Gerry King's image
  const { scrollYProgress } = useScroll({
    target: spotlightRef,
    offset: ["start end", "end start"]
  });
  
  const yImage = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className={`${styles.section} section-padding`} id="agents">
      <div className="container">
        
        {/* Gerry King Spotlight Section */}
        <div ref={spotlightRef} className={styles.spotlightContainer}>
          {/* Portrait Column */}
          <div className={styles.portraitColumn}>
            <div className={styles.imageFrame}>
              <motion.img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80"
                alt="Gerry King Portrait"
                className={styles.portraitImg}
                style={{ y: shouldReduceMotion ? 0 : yImage }}
              />
              <div className={styles.portraitOverlay} />
            </div>
            <div className={styles.decorativeGoldBar} />
          </div>

          {/* Text Info Column */}
          <motion.div
            className={styles.infoColumn}
            initial={shouldReduceMotion ? {} : { opacity: 0, x: 80 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.spotlightLabel}>FOUNDING CURATOR</span>
            <h2 className={styles.spotlightName}>Gerry King</h2>
            <h3 className={styles.spotlightTitle}>Principal Curator & Founder</h3>
            
            <p className={styles.spotlightBio}>
              Over three decades of architectural curation. Gerry believes that luxury real estate is not defined by transaction value, but by the geological, structural, and historical merit of the space itself.
            </p>
            <p className={styles.spotlightBio}>
              "A space shapes our thoughts, our relationships, and our legacies. Every residence vetted by SAI is a commitment to spatial intelligence, durable materials, and a silent, timeless elegance."
            </p>

            <div className={styles.spotlightContact}>
              <a href="mailto:gerry.king@sai.com" className={styles.contactItem} data-cursor="pointer">
                <Mail size={16} /> <span>gerry.king@sai-properties.com</span>
              </a>
              <a href="tel:+23058821000" className={styles.contactItem} data-cursor="pointer">
                <Phone size={16} /> <span>+230 5882 1000</span>
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Agents;
