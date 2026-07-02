import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Grid, List, Map } from 'lucide-react';
import { properties } from '../data/properties';
import { PropertyCard } from '../components/ui/PropertyCard';
import { FilterBar } from '../components/ui/FilterBar';
import { PropertyModal } from '../components/modals/PropertyModal';
import styles from './PropertiesPage.module.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

export const PropertiesPage = () => {
  const [location, setLocation] = useState('All');
  const [propertyType, setPropertyType] = useState('All');
  const [bedrooms, setBedrooms] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Featured');
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [viewMode, setViewMode] = useState('Grid');
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const locations = useMemo(() => Array.from(new Set(properties.map((p) => p.location))), []);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (location !== 'All' && p.location !== location) return false;
      if (propertyType !== 'All' && p.type !== propertyType) return false;
      if (bedrooms !== 'All') {
        if (bedrooms === '5+') {
          if (p.beds < 5) return false;
        } else {
          if (p.beds !== parseInt(bedrooms, 10)) return false;
        }
      }
      if (p.price > priceRange[1]) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'Price (High to Low)') return b.price - a.price;
      if (sortBy === 'Price (Low to High)') return a.price - b.price;
      if (sortBy === 'Newest') return b.yearBuilt - a.yearBuilt;
      // Default Featured
      if (a.isFeatured === b.isFeatured) return 0;
      return a.isFeatured ? -1 : 1;
    });
  }, [location, propertyType, bedrooms, searchQuery, priceRange, sortBy]);

  const displayedProperties = useMemo(() => {
    return filteredProperties.slice(0, visibleCount);
  }, [filteredProperties, visibleCount]);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className={styles.pageWrapper}
    >
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div className="container">
          <div className={styles.breadcrumbs}>
            <span>HOME</span>
            <ChevronRight size={10} className={styles.breadcrumbArrow} />
            <span className={styles.activeBreadcrumb}>PROPERTIES</span>
          </div>
          <h1 className={styles.pageTitle}>Our Properties</h1>
          <p className={styles.pageSubtitle}>
            Discover exceptional residences crafted for discerning buyers.
          </p>
        </div>
      </div>

      <div className="container">
        <FilterBar 
          location={location} setLocation={setLocation}
          propertyType={propertyType} setPropertyType={setPropertyType}
          bedrooms={bedrooms} setBedrooms={setBedrooms}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          sortBy={sortBy} setSortBy={setSortBy}
          priceRange={priceRange} setPriceRange={setPriceRange}
          locations={locations}
        />

        {/* Grid Header & View Toggle */}
        <div className={styles.gridHeader}>
          <div className={styles.resultsCount}>Showing {displayedProperties.length} of {filteredProperties.length} properties</div>
          <div className={styles.viewToggles}>
            <button className={`${styles.toggleBtn} ${viewMode === 'Grid' ? styles.toggleActive : ''}`} onClick={() => setViewMode('Grid')}><Grid size={16} /></button>
            <button className={`${styles.toggleBtn} ${viewMode === 'List' ? styles.toggleActive : ''}`} onClick={() => setViewMode('List')}><List size={16} /></button>
            <button className={`${styles.toggleBtn} ${viewMode === 'Map' ? styles.toggleActive : ''}`} onClick={() => setViewMode('Map')}><Map size={16} /></button>
          </div>
        </div>

        {/* Property Grid */}
        <div className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {displayedProperties.map((property, idx) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <PropertyCard property={property} index={idx} onViewDetails={setSelectedProperty} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <div className={styles.emptyState}>
            <h3 className={styles.emptyTitle}>No Properties Found</h3>
            <p className={styles.emptyDesc}>Adjust your filters to discover more residences.</p>
          </div>
        )}

        {/* Footer of Grid */}
        {filteredProperties.length > visibleCount && (
          <div className={styles.gridFooter}>
            <button className={styles.loadMoreBtn} onClick={() => setVisibleCount(v => v + 6)}>
              LOAD MORE PROPERTIES
            </button>
            <div className={styles.footerCount}>Showing {displayedProperties.length} of {filteredProperties.length} properties</div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PropertiesPage;
