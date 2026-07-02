import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Magnetic } from '../ui/Magnetic';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Scroll listener to toggle background style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is active
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PROPERTIES', path: '/properties' },
    { name: 'ABOUT US', path: '/about' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Hamburger transition variants
  const line1Variants = {
    closed: { rotate: 0, y: 0 },
    opened: { rotate: 45, y: 6 },
  };

  const line2Variants = {
    closed: { opacity: 1, scaleX: 1 },
    opened: { opacity: 0, scaleX: 0 },
  };

  const line3Variants = {
    closed: { rotate: 0, y: 0 },
    opened: { rotate: -45, y: -6 },
  };

  return (
    <>
      <header
        className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${
          isMobileMenuOpen ? styles.menuOpen : ''
        }`}
      >
        <div className={styles.container}>
          {/* Logo */}
          <Magnetic>
            <Link to="/" className={styles.logo} data-cursor="pointer">
              <span className={styles.logoText}>SAI</span>
            </Link>
          </Magnetic>

          {/* Desktop Links */}
          <nav className={styles.desktopNav}>
            {navLinks.map((link) => (
              <Magnetic key={link.name}>
                <Link
                  to={link.path}
                  className={`${styles.navLink} ${isActive(link.path) ? styles.active : ''}`}
                  data-cursor="pointer"
                >
                  {link.name}
                </Link>
              </Magnetic>
            ))}
          </nav>

          {/* Action Button */}
          <div className={styles.navAction}>
            <Magnetic>
              <Button variant="primary" size="sm" href="/contact" style={{ backgroundColor: '#fff', color: '#000', borderRadius: '50px', padding: '10px 24px', fontSize: '11px', letterSpacing: '0.1em' }}>
                BOOK AN APPOINTMENT
              </Button>
            </Magnetic>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            className={styles.hamburger}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            data-cursor="pointer"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
              <motion.line
                x1="0" y1="1" x2="20" y2="1"
                stroke="currentColor"
                strokeWidth="1.5"
                variants={line1Variants}
                animate={isMobileMenuOpen ? 'opened' : 'closed'}
                transition={{ duration: 0.3 }}
              />
              <motion.line
                x1="0" y1="7" x2="20" y2="7"
                stroke="currentColor"
                strokeWidth="1.5"
                variants={line2Variants}
                animate={isMobileMenuOpen ? 'opened' : 'closed'}
                transition={{ duration: 0.2 }}
              />
              <motion.line
                x1="0" y1="13" x2="20" y2="13"
                stroke="currentColor"
                strokeWidth="1.5"
                variants={line3Variants}
                animate={isMobileMenuOpen ? 'opened' : 'closed'}
                transition={{ duration: 0.3 }}
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={styles.mobileOverlay}
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={styles.overlayContainer}>
              <motion.nav
                className={styles.mobileNav}
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.1,
                      delayChildren: 0.2,
                    },
                  },
                }}
                initial="hidden"
                animate="visible"
              >
                {navLinks.map((link) => (
                  <motion.div
                    key={link.name}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
                  >
                    <Link
                      to={link.path}
                      className={`${styles.mobileNavLink} ${
                        isActive(link.path) ? styles.mobileActive : ''
                      }`}
                      data-cursor="pointer"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  className={styles.mobileCTA}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6 }}
                >
                  <Button variant="primary" size="lg" href="/contact" style={{ width: '100%' }}>
                    Get In Touch <ArrowRight className={styles.ctaArrow} />
                  </Button>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
