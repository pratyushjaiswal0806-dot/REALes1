import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Phone, Mail, Award, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
import styles from './AgentModal.module.css';

export const AgentModal = ({ agent, onClose }) => {
  if (!agent) return null;

  const { showToast } = useApp();
  const modalRef = useRef(null);
  const { name, title, specialization, bio, phone, email, image } = agent;

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: `Hello ${name}, I am interested in discussing investment options.`,
  });
  const [formLoading, setFormLoading] = useState(false);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Listen for Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Focus trap
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;

    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex="0"]'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabTrap = (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    modal.addEventListener('keydown', handleTabTrap);
    firstElement?.focus();

    return () => {
      modal.removeEventListener('keydown', handleTabTrap);
    };
  }, [agent]);

  const handleInputChange = (e) => {
    const { name: fieldName, value } = e.target;
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name: clientName, email: clientEmail, message } = formData;

    if (!clientName.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }

    if (!clientEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    if (!message.trim()) {
      showToast('Please enter a message', 'error');
      return;
    }

    setFormLoading(true);

    setTimeout(() => {
      showToast(`Your message has been sent to ${name}!`, 'success');
      setFormLoading(false);
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1200);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <motion.div
        ref={modalRef}
        className={styles.modalContent}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button className={styles.closeButton} onClick={onClose} aria-label="Close modal" data-cursor="pointer">
          <X size={20} />
        </button>

        <div className={styles.grid}>
          {/* Left Column: Photo */}
          <div className={styles.photoColumn}>
            <img src={image} alt={name} className={styles.image} />
          </div>

          {/* Right Column: Profile Info & Form */}
          <div className={styles.infoColumn}>
            <div className={styles.header}>
              <span className={styles.specialization}>{specialization}</span>
              <h2 className={styles.name}>{name}</h2>
              <span className={styles.title}>{title}</span>
            </div>

            <div className={styles.contactDetails}>
              <a href={`tel:${phone}`} className={styles.contactItem} data-cursor="pointer">
                <Phone size={16} className={styles.icon} />
                <span>{phone}</span>
              </a>
              <a href={`mailto:${email}`} className={styles.contactItem} data-cursor="pointer">
                <Mail size={16} className={styles.icon} />
                <span>{email}</span>
              </a>
            </div>

            <div className={styles.sectionBlock}>
              <h4 className={styles.sectionTitle}>Biography</h4>
              <p className={styles.bioText}>{bio}</p>
            </div>

            <div className={styles.sectionBlock}>
              <h4 className={styles.sectionTitle}>Key Focus Areas</h4>
              <ul className={styles.focusList}>
                <li className={styles.focusItem}>
                  <Check size={14} className={styles.checkIcon} />
                  <span>Market valuation & analysis</span>
                </li>
                <li className={styles.focusItem}>
                  <Check size={14} className={styles.checkIcon} />
                  <span>Exclusive buyer representation</span>
                </li>
                <li className={styles.focusItem}>
                  <Check size={14} className={styles.checkIcon} />
                  <span>Off-market portfolio access</span>
                </li>
              </ul>
            </div>

            {/* Direct message form */}
            <div className={styles.formBlock}>
              <h4 className={styles.sectionTitle}>Direct Consultation Request</h4>
              <form onSubmit={handleFormSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name *"
                    className={styles.input}
                    disabled={formLoading}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address *"
                    className={styles.input}
                    disabled={formLoading}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className={styles.textarea}
                    disabled={formLoading}
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  style={{ width: '100%' }}
                  loading={formLoading}
                >
                  Send Message
                </Button>
              </form>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AgentModal;
