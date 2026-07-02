import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCounter } from '../../hooks/useCounter';
import styles from './StatCard.module.css';

export const StatCard = ({ icon: Icon, target, label, suffix = "" }) => {
  const { ref, isInView } = useScrollReveal({ threshold: 0.1, triggerOnce: true });
  const count = useCounter(target, 1500, isInView);

  return (
    <div ref={ref} className={styles.card} data-cursor="pointer">
      <div className={styles.iconWrapper}>
        {Icon && <Icon className={styles.icon} strokeWidth={1.5} />}
      </div>
      <div className={styles.numberWrapper}>
        <span className={styles.number}>{count}</span>
        <span className={styles.suffix}>{suffix}</span>
      </div>
      <p className={styles.label}>{label}</p>
    </div>
  );
};

export default StatCard;
