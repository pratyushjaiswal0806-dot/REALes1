import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} data-cursor="pointer">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Column 1: Logo and Tagline */}
          <div className={styles.column}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoText}>SAI</span>
              <span className={styles.logoSubtext}>PROPERTIES</span>
            </Link>
            <p className={styles.tagline}>
              Curating exceptional properties and creating timeless investments. Where design integrity meets bespoke client services.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.column}>
            <h4 className={styles.heading}>Navigation</h4>
            <ul className={styles.linksList}>
              <li>
                <Link to="/" className={styles.link}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className={styles.link}>
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/services" className={styles.link}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.link}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className={styles.column}>
            <h4 className={styles.heading}>Head Office</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin className={styles.icon} />
                <span>12 Riviere Road, Tamarin, Mauritius</span>
              </li>
              <li className={styles.contactItem}>
                <Phone className={styles.icon} />
                <span>+230 5882 1145</span>
              </li>
              <li className={styles.contactItem}>
                <Mail className={styles.icon} />
                <span>concierge@sai-properties.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div className={styles.column}>
            <h4 className={styles.heading}>Follow Us</h4>
            <p className={styles.socialText}>Join our digital space for design inspiration and early off-market listings.</p>
            <div className={styles.socials}>
              <a href="https://instagram.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                <Facebook size={18} />
              </a>
              <a href="https://linkedin.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {currentYear} Sai Properties. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#privacy" className={styles.bottomLink}>
              Privacy Policy
            </a>
            <span className={styles.divider}>|</span>
            <a href="#terms" className={styles.bottomLink}>
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
