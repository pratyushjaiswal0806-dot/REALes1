import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Bed, Bath, Maximize, Calendar, Car, Check, Phone, Mail, ArrowRight } from 'lucide-react';
import { agents } from '../../data/agents';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
import styles from './PropertyModal.module.css';

export const PropertyModal = ({ property, onClose }) => {
  if (!property) return null;

  const { showToast } = useApp();
  const modalRef = useRef(null);

  const {
    name,
    location,
    price,
    beds,
    baths,
    sqm,
    yearBuilt,
    parking,
    images,
    description,
    features,
    agentId,
  } = property;

  // Find agent profile details
  const agent = agents.find((a) => a.id === agentId) || agents[0];

  // Image Gallery states
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: `I would like to schedule a viewing for ${name}.`,
  });
  const [formLoading, setFormLoading] = useState(false);

  // Lock body scrolling when modal is open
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

  // Focus trap implementation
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
  }, [property]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name: clientName, email, date } = formData;

    if (!clientName.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    if (!date) {
      showToast('Please select a preferred viewing date', 'error');
      return;
    }

    setFormLoading(true);

    setTimeout(() => {
      showToast('Viewing schedule request sent successfully!', 'success');
      setFormLoading(false);
      // Close modal after 2s delay as requested
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1200);
  };

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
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
          {/* Left Column: Visuals */}
          <div className={styles.visualsColumn}>
            {/* Main Image Gallery */}
            <div className={styles.galleryMain}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIdx}
                  src={images[activeImageIdx]}
                  alt={`${name} view ${activeImageIdx + 1}`}
                  className={styles.mainImg}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={handlePrevImage} data-cursor="pointer">
                    &lsaquo;
                  </button>
                  <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={handleNextImage} data-cursor="pointer">
                    &rsaquo;
                  </button>
                </>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className={styles.thumbnails}>
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    className={`${styles.thumbBtn} ${idx === activeImageIdx ? styles.activeThumb : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    data-cursor="pointer"
                  >
                    <img src={img} alt={`thumbnail ${idx + 1}`} className={styles.thumbImg} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Info */}
          <div className={styles.infoColumn}>
            <div className={styles.header}>
              <h2 className={styles.title}>{name}</h2>
              <div className={styles.locationRow}>
                <MapPin size={16} className={styles.locIcon} />
                <span>{location}</span>
              </div>
              <div className={styles.price}>{formatPrice(price)}</div>
            </div>

            {/* Stats Grid cells */}
            <div className={styles.statsGrid}>
              {beds > 0 && (
                <div className={styles.statCell}>
                  <Bed size={18} className={styles.cellIcon} />
                  <div className={styles.cellValue}>{beds}</div>
                  <div className={styles.cellLabel}>Bedrooms</div>
                </div>
              )}
              {baths > 0 && (
                <div className={styles.statCell}>
                  <Bath size={18} className={styles.cellIcon} />
                  <div className={styles.cellValue}>{baths}</div>
                  <div className={styles.cellLabel}>Bathrooms</div>
                </div>
              )}
              <div className={styles.statCell}>
                <Maximize size={18} className={styles.cellIcon} />
                <div className={styles.cellValue}>{sqm}</div>
                <div className={styles.cellLabel}>Sqm</div>
              </div>
              {yearBuilt && (
                <div className={styles.statCell}>
                  <Calendar size={18} className={styles.cellIcon} />
                  <div className={styles.cellValue}>{yearBuilt}</div>
                  <div className={styles.cellLabel}>Built</div>
                </div>
              )}
              <div className={styles.statCell}>
                <Car size={18} className={styles.cellIcon} />
                <div className={styles.cellValue}>{parking}</div>
                <div className={styles.cellLabel}>Parking</div>
              </div>
            </div>

            {/* Description */}
            <div className={styles.sectionBlock}>
              <h4 className={styles.sectionTitle}>Overview</h4>
              <p className={styles.descriptionText}>{description}</p>
            </div>

            {/* Features/Amenities */}
            <div className={styles.sectionBlock}>
              <h4 className={styles.sectionTitle}>Features & Amenities</h4>
              <div className={styles.featuresGrid}>
                {features.map((feat) => (
                  <div key={feat} className={styles.featureItem}>
                    <Check size={14} className={styles.checkIcon} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule a viewing form */}
            <div className={`${styles.sectionBlock} ${styles.formBlock}`}>
              <h4 className={styles.sectionTitle}>Schedule a Private Viewing</h4>
              <form onSubmit={handleFormSubmit} className={styles.viewForm}>
                <div className={styles.formRow}>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name *"
                    className={styles.input}
                    disabled={formLoading}
                  />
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
                <div className={styles.formRow}>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone (Optional)"
                    className={styles.input}
                    disabled={formLoading}
                  />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className={styles.input}
                    disabled={formLoading}
                  />
                </div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="3"
                  className={styles.textarea}
                  disabled={formLoading}
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  style={{ width: '100%' }}
                  loading={formLoading}
                >
                  Request Appointment
                </Button>
              </form>
            </div>

            {/* Contact Agent */}
            <div className={styles.agentBlock}>
              <h4 className={styles.sectionTitle}>Listing Representative</h4>
              <div className={styles.agentCard}>
                <img src={agent.image} alt={agent.name} className={styles.agentImg} />
                <div className={styles.agentInfo}>
                  <h5 className={styles.agentName}>{agent.name}</h5>
                  <span className={styles.agentTitle}>{agent.title}</span>
                  <div className={styles.agentContactLinks}>
                    <a href={`tel:${agent.phone}`} className={styles.agentContactItem} data-cursor="pointer">
                      <Phone size={14} />
                      <span>{agent.phone}</span>
                    </a>
                    <a href={`mailto:${agent.email}`} className={styles.agentContactItem} data-cursor="pointer">
                      <Mail size={14} />
                      <span>{agent.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PropertyModal;
