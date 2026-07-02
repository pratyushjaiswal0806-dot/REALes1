import React from 'react';
import { motion } from 'framer-motion';
import styles from './SectionHeading.module.css';

export const SectionHeading = ({
  label,
  title,
  description,
  align = 'center',
}) => {
  const containerClass = `${styles.headingContainer} ${styles[align]}`;

  return (
    <motion.div
      className={containerClass}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {label && <span className={styles.label}>{label}</span>}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </motion.div>
  );
};

export default SectionHeading;
