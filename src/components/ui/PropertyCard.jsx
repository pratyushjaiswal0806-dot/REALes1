import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Maximize, BedDouble, Bath } from 'lucide-react';
import styles from './PropertyCard.module.css';

export const PropertyCard = ({ property, index = 0, onViewDetails }) => {
  return (
    <div className={styles.card} onClick={() => onViewDetails(property)} data-cursor="pointer">
      <div className={styles.imageContainer}>
        <img src={property.images[0]} alt={property.name} className={styles.image} />
        <div className={styles.overlay} />
        
        {/* Top Badges */}
        <div className={styles.topBar}>
          <span className={styles.counterBadge}>{index + 1}/9</span>
          <button className={styles.heartBtn}>
            <Heart size={16} />
          </button>
        </div>

        {/* Status Badge */}
        {property.isFeatured && (
          <div className={styles.statusBadge}>Featured</div>
        )}

        {/* Quick View Hover Button */}
        <div className={styles.quickViewWrapper}>
          <button className={styles.quickViewBtn}>Quick View</button>
        </div>

        {/* Bottom Content overlaid on image */}
        <div className={styles.bottomContent}>
          <div className={styles.price}>${(property.price / 1000000).toFixed(1)}M</div>
          <h3 className={styles.title}>{property.name}</h3>
          <p className={styles.location}>{property.location}</p>
          <div className={styles.metrics}>
            <div className={styles.metric}><BedDouble size={14} /> <span>{property.beds} Beds</span></div>
            <div className={styles.metric}><Bath size={14} /> <span>{property.baths} Baths</span></div>
            <div className={styles.metric}><Maximize size={14} /> <span>{property.sqm} sqm</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};
