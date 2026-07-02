import React from 'react';
import { motion } from 'framer-motion';
import * as Lucide from 'lucide-react';
import styles from './ServiceCard.module.css';

export const ServiceCard = ({ service, reverse = false }) => {
  const { title, shortDescription, iconName, description, image } = service;

  // Retrieve the appropriate Lucide icon component
  const IconComponent = Lucide[iconName] || Lucide.HelpCircle;

  return (
    <motion.div
      className={`${styles.card} ${reverse ? styles.reverse : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image side */}
      <div className={styles.imageColumn}>
        <div className={styles.imageContainer}>
          <img src={image} alt={title} className={styles.image} />
          <div className={styles.imageOverlay} />
        </div>
      </div>

      {/* Text side */}
      <div className={styles.textColumn}>
        <div className={styles.iconWrapper}>
          <IconComponent className={styles.icon} strokeWidth={1.2} />
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.shortDesc}>{shortDescription}</p>
        
        <div className={styles.paragraphs}>
          {description.map((paragraph, index) => (
            <p key={index} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
