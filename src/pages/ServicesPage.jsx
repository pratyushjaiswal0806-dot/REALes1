import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { services } from '../data/services';
import { ServiceCard } from '../components/ui/ServiceCard';
import { Button } from '../components/ui/Button';
import styles from './ServicesPage.module.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

export const ServicesPage = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="page-transition-wrapper"
    >
      {/* Short Page Header Banner (~50vh) */}
      <div className={styles.headerBanner}>
        {/* Background Image overlay */}
        <div className={styles.bannerBgWrapper}>
          <img
            src="https://picsum.photos/seed/service_banner/1600/900"
            alt="Sai Properties Office Reception"
            className={styles.bannerBgImage}
          />
          <div className={styles.bannerOverlay} />
        </div>

        <div className={`container ${styles.bannerContent}`}>
          {/* Breadcrumbs */}
          <div className={styles.breadcrumbs}>
            <a href="/" className={styles.breadcrumbLink} data-cursor="pointer">
              Home
            </a>
            <ChevronRight size={12} className={styles.breadcrumbArrow} />
            <span className={styles.breadcrumbActive}>Services</span>
          </div>

          <h1 className={styles.pageTitle}>Our Services</h1>
          <p className={styles.pageSubtitle}>
            A comprehensive suite of bespoke real estate capabilities designed for the international investor.
          </p>
        </div>
      </div>

      {/* Services List Section */}
      <div className="container section-padding">
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              reverse={index % 2 !== 0} // Alternate layouts
            />
          ))}
        </div>
      </div>

      {/* CTA section at bottom of services */}
      <section className={styles.bottomCta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Begin a Discussion?</h2>
            <p className={styles.ctaSubtitle}>
              Whether you are listing a property, seeking valuations, or expanding an international portfolio, our advisors are here.
            </p>
            <Button variant="primary" size="lg" href="/contact">
              Contact an Advisor
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default ServicesPage;
