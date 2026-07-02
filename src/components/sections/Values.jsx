import React from 'react';
import { motion } from 'framer-motion';
import { values } from '../../data/values';
import { ValueCard } from '../ui/ValueCard';
import styles from './Values.module.css';

export const Values = () => {
  return (
    <section className={`${styles.section} section-padding`} id="values">
      <div className="container">
        
        {/* Mission Statement Pull Quote */}
        <div className={styles.quoteWrapper}>
          <motion.p
            className={styles.quote}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            “We do not measure our work in square meters, but in the emotional resonance of the spaces we curate. <br />
            SAI exists to elevate architectural design into a lifelong sanctuary, securing a legacy <br />
            of <em>pure design integrity</em> that endures for generations.”
          </motion.p>
        </div>

        {/* Asymmetrical grid containing 5 cards + 2 editorial images */}
        <div className={styles.grid}>
          {/* Item 1: Value Card 01 */}
          <div className={styles.gridItem}>
            <ValueCard value={values[0]} index={0} />
          </div>

          {/* Item 2: Value Card 02 */}
          <div className={styles.gridItem}>
            <ValueCard value={values[1]} index={1} />
          </div>

          {/* Item 3: Editorial Image 1 */}
          <motion.div
            className={`${styles.gridItem} ${styles.imageItem}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.imageContainer}>
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
                alt="Architectural detailing"
                className={styles.image}
              />
              <div className={styles.imageOverlay} />
            </div>
          </motion.div>

          {/* Item 4: Value Card 03 */}
          <div className={styles.gridItem}>
            <ValueCard value={values[2]} index={2} />
          </div>

          {/* Item 5: Editorial Image 2 */}
          <motion.div
            className={`${styles.gridItem} ${styles.imageItem} ${styles.imageOffset}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.imageContainer}>
              <img
                src="https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=600&q=80"
                alt="Luxury design finish"
                className={styles.image}
              />
              <div className={styles.imageOverlay} />
            </div>
          </motion.div>

          {/* Item 6: Value Card 04 */}
          <div className={styles.gridItem}>
            <ValueCard value={values[3]} index={3} />
          </div>

          {/* Item 7: Value Card 05 */}
          <div className={styles.gridItem}>
            <ValueCard value={values[4]} index={4} />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Values;
