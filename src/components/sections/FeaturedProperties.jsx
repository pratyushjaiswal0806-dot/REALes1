import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { properties } from '../../data/properties';
import { PropertyCard } from '../ui/PropertyCard';
import styles from './FeaturedProperties.module.css';

export const FeaturedProperties = ({ onViewPropertyDetails }) => {
  const scrollRef = useRef(null);
  
  // Filter for featured entries
  const featured = properties.filter((p) => p.isFeatured);

  const scrollLeft = () => {
    if (scrollRef.current) {
      const card = scrollRef.current.querySelector(`.${styles.cardWrapper}`);
      const cardWidth = card ? card.offsetWidth + 24 : 350;
      scrollRef.current.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      const card = scrollRef.current.querySelector(`.${styles.cardWrapper}`);
      const cardWidth = card ? card.offsetWidth + 24 : 350;
      scrollRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  };

  return (
    <section className={`${styles.section} section-padding`} id="featured">
      <div className="container">
        
        {/* Header with inline button */}
        <div className={styles.headerRow}>
          <div className={styles.titleColumn}>
            <span className={styles.label}>Selected Works</span>
            <h2 className={styles.title}>Featured Residences</h2>
          </div>
          <Link to="/properties" className={styles.viewAllLink} data-cursor="pointer">
            View All Properties <ArrowRight size={16} className={styles.arrowIcon} />
          </Link>
        </div>

        {/* Carousel Container */}
        <div className={styles.carouselWrapper}>
          {/* Scroll Buttons */}
          <button
            className={`${styles.navButton} ${styles.leftBtn}`}
            onClick={scrollLeft}
            aria-label="Scroll left"
            data-cursor="pointer"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            className={`${styles.navButton} ${styles.rightBtn}`}
            onClick={scrollRight}
            aria-label="Scroll right"
            data-cursor="pointer"
          >
            <ChevronRight size={20} />
          </button>

          {/* Snap scroll container */}
          <div ref={scrollRef} className={`${styles.carousel} hide-scrollbar`}>
            {featured.map((property) => (
              <div key={property.id} className={styles.cardWrapper}>
                <PropertyCard
                  property={property}
                  onViewDetails={onViewPropertyDetails}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProperties;
