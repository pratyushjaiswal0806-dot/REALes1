import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import styles from './AgentCard.module.css';

export const AgentCard = ({ agent, onViewDetails }) => {
  const { name, title, specialization, bio, image } = agent;

  return (
    <motion.div
      className={styles.card}
      onClick={() => onViewDetails && onViewDetails(agent)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      data-cursor="pointer"
    >
      <div className={styles.imageContainer}>
        <img src={image} alt={name} className={styles.image} />
        <div className={styles.specializationBadge}>{specialization}</div>
      </div>
      <div className={styles.content}>
        <span className={styles.titleLabel}>{title}</span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.bio}>{bio}</p>
        <div className={styles.viewMoreRow}>
          <span className={styles.viewMoreLink}>Contact Agent</span>
          <div className={styles.underline} />
        </div>
      </div>
    </motion.div>
  );
};

export default AgentCard;
