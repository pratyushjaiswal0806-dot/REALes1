import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BedDouble, Bath, Maximize, ArrowRight, Shield, Sparkles, Waves, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { properties } from '../../data/properties';
import styles from './PropertyShowcase.module.css';

export const PropertyShowcase = () => {
  const scrollRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Filter out commercial, show premium residences
  const displayProperties = properties.filter(p => p.type !== 'Commercial');

  const scroll = (direction) => {
    if (scrollRef.current) {
      const card = scrollRef.current.querySelector(`.${styles.card}`);
      const cardWidth = card ? card.offsetWidth + 32 : 400; // width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth'
      });
    }
  };

  // Helper function to map features to Lucide icons
  const getFeatureIcon = (feature) => {
    switch (feature.toLowerCase()) {
      case 'swimming pool':
      case 'saltwater pool':
      case 'lap pool':
      case 'private jacuzzi':
        return <Waves size={16} />;
      case 'smart home system':
      case 'smart home automation':
      case 'smart lock security':
        return <Sparkles size={16} />;
      case 'security cameras':
      case '24/7 security':
      case '24/7 security patrol':
        return <Shield size={16} />;
      default:
        return <Compass size={16} />;
    }
  };

  return (
    <section className={`${styles.section} section-padding`} id="properties-showcase">
      <div className={styles.outerContainer}>
        {/* Asymmetric Header */}
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <span className={styles.label}>PROPERTY SHOWCASE</span>
            <h2 className={styles.title}>"The Mines Behind SAI"</h2>
          </div>
          <div className={styles.descArea}>
            <p className={styles.description}>
              An uncompromising vetting of raw materials, sculptural structures, and serene vistas. Every residence is chosen as a geological and architectural masterwork.
            </p>
            {/* Scroll Navigation Buttons */}
            <div className={styles.navigation}>
              <button 
                onClick={() => scroll('left')} 
                className={styles.navBtn} 
                aria-label="Scroll left"
                data-cursor="pointer"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => scroll('right')} 
                className={styles.navBtn} 
                aria-label="Scroll right"
                data-cursor="pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Snap Carousel Container */}
        <div ref={scrollRef} className={`${styles.carousel} hide-scrollbar`}>
          {displayProperties.map((property, idx) => {
            // Get up to 3 select features to show as icons
            const keyFeatures = property.features.slice(0, 3);
            
            return (
              <motion.div
                key={property.id}
                className={styles.card}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 50 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Image Container with bleed layout */}
                <div className={styles.imageWrapper}>
                  <img src={property.images[0]} alt={property.name} className={styles.image} />
                  <span className={styles.priceTag}>
                    ${(property.price / 1000000).toFixed(2)}M
                  </span>
                </div>

                {/* Details Container */}
                <div className={styles.details}>
                  <span className={styles.type}>{property.type}</span>
                  <h3 className={styles.propertyName}>{property.name}</h3>
                  <p className={styles.location}>{property.location}</p>

                  <div className={styles.divider} />

                  {/* Standard metrics */}
                  <div className={styles.metrics}>
                    <div className={styles.metric}>
                      <BedDouble size={14} className={styles.metricIcon} />
                      <span>{property.beds} Bed</span>
                    </div>
                    <div className={styles.metric}>
                      <Bath size={14} className={styles.metricIcon} />
                      <span>{property.baths} Bath</span>
                    </div>
                    <div className={styles.metric}>
                      <Maximize size={14} className={styles.metricIcon} />
                      <span>{property.sqm} sqm</span>
                    </div>
                  </div>

                  <div className={styles.divider} />

                  {/* Staggered Amenity Icons */}
                  <div className={styles.amenitiesSection}>
                    <span className={styles.sectionLabel}>Key Inclusions:</span>
                    <motion.div 
                      className={styles.amenityIcons}
                      variants={{
                        initial: {},
                        animate: {
                          transition: {
                            staggerChildren: shouldReduceMotion ? 0 : 0.1,
                          }
                        }
                      }}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true }}
                    >
                      {keyFeatures.map((feature, fIdx) => (
                        <motion.div
                          key={fIdx}
                          className={styles.amenityBadge}
                          variants={{
                            initial: { opacity: 0, scale: 0.8, y: 10 },
                            animate: { 
                              opacity: 1, 
                              scale: 1, 
                              y: 0,
                              transition: { duration: 0.4, ease: "easeOut" }
                            }
                          }}
                          title={feature}
                        >
                          {getFeatureIcon(feature)}
                          <span className={styles.featureText}>{feature}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>

                  <a href={`/properties?id=${property.id}`} className={styles.viewLink} data-cursor="pointer">
                    View Sanctuaries <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PropertyShowcase;
