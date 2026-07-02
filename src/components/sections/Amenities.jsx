import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import styles from './Amenities.module.css';

export const Amenities = () => {
  const items = [
    {
      id: 1,
      title: "Restorative Sanctuaries",
      subtitle: "Private thermal pools and sensory dry saunas designed for cellular restoration and peace.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
      tall: false,
    },
    {
      id: 2,
      title: "Contemplation Salons",
      subtitle: "Curated libraries and galleries showcasing local art, designed for deep reflection.",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80",
      tall: true, // Spans 2 rows
    },
    {
      id: 3,
      title: "Kinetic Pavilions",
      subtitle: "Training spaces integrated with open-air yoga decks to align movement and breath.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80",
      tall: false,
    },
    {
      id: 4,
      title: "Botanical Corridors",
      subtitle: "Sculpted native pathways and reflection pools designed to restore natural circadian rhythms.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
      tall: false,
    },
    {
      id: 5,
      title: "Gastronomic Salons",
      subtitle: "Custom tasting tables and professional chef kitchens built for bespoke culinary storytelling.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      tall: true, // Spans 2 rows
    },
    {
      id: 6,
      title: "Structural Dialogue",
      subtitle: "A balanced dialogue between local natural stone, ancient teak, and contemporary glass.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      tall: false,
    },
  ];

  return (
    <section className={`${styles.section} section-padding`} id="amenities">
      <div className="container">
        
        <SectionHeading
          label="REFINED AMENITIES"
          title="Architectural Intent & Rituals"
          description="Our physical amenities are designed as sanctuaries for daily rituals—quiet environments crafted to foster intellectual reflection, physical restoration, and culinary artistry."
        />

        <div className={styles.masonryGrid}>
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              className={`${styles.card} ${item.tall ? styles.tallCard : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover="hover"
              data-cursor="pointer"
            >
              {/* Background Image */}
              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} className={styles.image} />
              </div>

              {/* Dark Gradient Overlay */}
              <div className={styles.overlay} />

              {/* Floating Content */}
              <div className={styles.content}>
                <h3 className={styles.title}>{item.title}</h3>
                <div className={styles.revealWrapper}>
                  <p className={styles.subtitle}>{item.subtitle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Amenities;
