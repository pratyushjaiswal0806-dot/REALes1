import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
import { Magnetic } from '../ui/Magnetic';
import styles from './CTA.module.css';

export const CTA = () => {
  const { showToast } = useApp();
  
  // Controlled form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    // Validation
    if (!name.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    if (!message.trim()) {
      showToast('Please enter your enquiry message', 'error');
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      showToast('Enquiry sent successfully! We will contact you shortly.', 'success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setLoading(false);
    }, 1200);
  };

  return (
    <section className={styles.ctaSection} id="cta">
      {/* Background Image & Overlay */}
      <div className={styles.bgWrapper}>
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
          alt="Luxury villa at dusk"
          className={styles.bgImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className="container">
        <div className={styles.contentGrid}>
          {/* Text column */}
          <motion.div
            className={styles.textColumn}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.label}>PRIVATE CONSULTATION</span>
            <h2 className={styles.title}>Acquire Your Absolute Sanctuary</h2>
            <p className={styles.description}>
              We do not simply broker transactions; we align discerning individuals with spatial sanctuaries that resonate with their life's philosophy. Register to commence a bespoke private dialogue.
            </p>
            <div className={styles.buttons}>
              <Magnetic>
                <Button variant="primary" size="md" href="/properties">
                  Browse Collection
                </Button>
              </Magnetic>
              <Magnetic>
                <Button variant="secondary" size="md" href="/about" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.3)' }}>
                  Learn Our Process
                </Button>
              </Magnetic>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            className={styles.formColumn}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className={styles.form}>
              <h3 className={styles.formTitle}>Send an Enquiry</h3>
              
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name *"
                  className={styles.input}
                  disabled={loading}
                />
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address *"
                  className={styles.input}
                  disabled={loading}
                />
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number (Optional)"
                  className={styles.input}
                  disabled={loading}
                />
              </div>

              <div className={styles.inputGroup}>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about the property or project you have in mind... *"
                  rows="4"
                  className={styles.textarea}
                  disabled={loading}
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                style={{ width: '100%' }}
                loading={loading}
              >
                Submit Enquiry
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
