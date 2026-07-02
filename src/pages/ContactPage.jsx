import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import styles from './ContactPage.module.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

export const ContactPage = () => {
  const { showToast } = useApp();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error once user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fill in the required fields correctly.', 'error');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      showToast('Message sent successfully! We will get in touch.', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
      });
      setErrors({});
      setLoading(false);
    }, 1200);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="page-transition-wrapper"
    >
      {/* Page Header */}
      <div className={styles.headerBanner}>
        <div className="container">
          <div className={styles.breadcrumbs}>
            <a href="/" className={styles.breadcrumbLink} data-cursor="pointer">
              Home
            </a>
            <ChevronRight size={12} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbActive}>Contact</span>
          </div>

          <h1 className={styles.pageTitle}>Contact Our Advisors</h1>
          <p className={styles.pageSubtitle}>
            Initiate a private dialogue with our real estate specialists to discuss lists or acquisitions.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="container section-padding">
        <div className={styles.splitLayout}>
          
          {/* Form column (Left) */}
          <div className={styles.formColumn}>
            <form onSubmit={handleFormSubmit} className={styles.form} noValidate>
              <h2 className={styles.formHeading}>Send an Enquiry</h2>
              <p className={styles.formSubtitle}>
                Complete the fields below to trigger a structured consultation matching your requirements.
              </p>

              {/* Name */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  placeholder="e.g. Jean Dupont"
                  disabled={loading}
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
              </div>

              {/* Email & Phone Row */}
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                    placeholder="e.g. jean@example.com"
                    disabled={loading}
                  />
                  {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={styles.input}
                    placeholder="e.g. +230 5XXX XXXX"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Subject Dropdown */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Subject of Enquiry</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={styles.select}
                  disabled={loading}
                  data-cursor="pointer"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Schedule a Viewing">Schedule a Viewing</option>
                  <option value="List My Property">List My Property</option>
                  <option value="Investment Advisory">Investment Advisory</option>
                  <option value="Legal & Transaction Support">Legal & Transaction Support</option>
                </select>
              </div>

              {/* Message */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="6"
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  placeholder="Tell us about the property or project you have in mind..."
                  disabled={loading}
                />
                {errors.message && <span className={styles.errorText}>{errors.message}</span>}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                style={{ alignSelf: 'flex-start' }}
              >
                Submit Consultation Request
              </Button>
            </form>
          </div>

          {/* Info column (Right) */}
          <div className={styles.infoColumn}>
            <div className={styles.infoBlock}>
              <h3 className={styles.infoHeading}>Our Office</h3>
              
              <ul className={styles.contactList}>
                <li className={styles.contactItem}>
                  <MapPin className={styles.icon} />
                  <div>
                    <span className={styles.contactLabel}>Address</span>
                    <p className={styles.contactText}>12 Riviere Road, Tamarin, Mauritius</p>
                  </div>
                </li>

                <li className={styles.contactItem}>
                  <Phone className={styles.icon} />
                  <div>
                    <span className={styles.contactLabel}>Phone</span>
                    <p className={styles.contactText}>+230 5882 1145 (General Desk)</p>
                    <p className={styles.contactText}>+230 5762 9012 (Concierge Advisory)</p>
                  </div>
                </li>

                <li className={styles.contactItem}>
                  <Mail className={styles.icon} />
                  <div>
                    <span className={styles.contactLabel}>Email</span>
                    <p className={styles.contactText}>concierge@sai-properties.com</p>
                    <p className={styles.contactText}>acquisitions@sai-properties.com</p>
                  </div>
                </li>

                <li className={styles.contactItem}>
                  <Clock className={styles.icon} />
                  <div>
                    <span className={styles.contactLabel}>Hours</span>
                    <p className={styles.contactText}>Monday — Friday: 9:00 AM — 6:00 PM</p>
                    <p className={styles.contactText}>Saturday: By private appointment only</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className={styles.infoBlock}>
              <h4 className={styles.infoSubheading}>Digital Spaces</h4>
              <div className={styles.socials}>
                <a href="https://instagram.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" data-cursor="pointer">
                  <Instagram size={20} />
                </a>
                <a href="https://facebook.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" data-cursor="pointer">
                  <Facebook size={20} />
                </a>
                <a href="https://linkedin.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" data-cursor="pointer">
                  <Linkedin size={20} />
                </a>
                <a href="https://twitter.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" data-cursor="pointer">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            {/* Stylized Map Placeholder */}
            <div className={styles.mapPlaceholder} data-cursor="pointer">
              <div className={styles.mapGridPattern} />
              <div className={styles.mapMarker}>
                <div className={styles.markerPulse} />
                <div className={styles.markerCenter} />
              </div>
              <span className={styles.mapLabel}>Port Louis & West Coast Office</span>
            </div>

          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
