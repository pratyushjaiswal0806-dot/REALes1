import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import styles from './Toast.module.css';

export const Toast = () => {
  const { toast, hideToast } = useApp();
  const { visible, message, type } = toast;

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        hideToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [visible, hideToast]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className={styles.icon} />;
      case 'error':
        return <AlertTriangle className={styles.icon} />;
      case 'info':
      default:
        return <Info className={styles.icon} />;
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`${styles.toast} ${styles[type]}`}
          initial={{ opacity: 0, x: 100, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 80, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          data-cursor="pointer"
        >
          <div className={styles.content}>
            {getIcon()}
            <span className={styles.message}>{message}</span>
          </div>
          <button className={styles.closeBtn} onClick={hideToast} data-cursor="pointer">
            <X className={styles.closeIcon} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
