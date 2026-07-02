import React from 'react';
import { Search, ChevronDown, X } from 'lucide-react';
import styles from './FilterBar.module.css';

export const FilterBar = ({ 
  location, setLocation, 
  propertyType, setPropertyType, 
  bedrooms, setBedrooms,
  searchQuery, setSearchQuery,
  sortBy, setSortBy,
  priceRange, setPriceRange,
  locations = []
}) => {
  const propertyTypes = ['All', 'Villa', 'Apartment', 'Penthouse', 'Commercial'];
  const bedroomOptions = ['All', '1', '2', '3', '4', '5+'];
  const sortOptions = ['Newest', 'Featured', 'Price (High to Low)', 'Price (Low to High)'];

  return (
    <div className={styles.filterModule}>
      <div className={styles.topRow}>
        
        {/* Search */}
        <div className={styles.searchWrapper}>
          <Search size={16} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search properties..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {/* Location Dropdown */}
        <div className={styles.selectWrapper}>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className={styles.select}>
            <option value="All">All Locations</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
          <ChevronDown size={14} className={styles.selectArrow} />
        </div>

        {/* Sort Dropdown */}
        <div className={styles.selectWrapper}>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={styles.select}>
            {sortOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          <ChevronDown size={14} className={styles.selectArrow} />
        </div>
      </div>

      <div className={styles.bottomRow}>
        {/* Property Type Pills */}
        <div className={styles.pillGroup}>
          <span className={styles.groupLabel}>PROPERTY TYPE</span>
          <div className={styles.pills}>
            {propertyTypes.map(type => (
              <button 
                key={type} 
                className={`${styles.pill} ${propertyType === type ? styles.pillActive : ''}`}
                onClick={() => setPropertyType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Bedrooms Segmented Control */}
        <div className={styles.pillGroup}>
          <span className={styles.groupLabel}>BEDROOMS</span>
          <div className={styles.segmentedControl}>
            {bedroomOptions.map(bed => (
              <button 
                key={bed} 
                className={`${styles.segment} ${bedrooms === bed ? styles.segmentActive : ''}`}
                onClick={() => setBedrooms(bed)}
              >
                {bed}
              </button>
            ))}
          </div>
        </div>

        {/* Price Slider (Single Range for Max Price visual) */}
        <div className={styles.pillGroup} style={{ flexGrow: 1, maxWidth: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span className={styles.groupLabel}>MAX PRICE</span>
            <span className={styles.priceValues}>${(priceRange[1] / 1000000).toFixed(1)}M</span>
          </div>
          <input 
            type="range" 
            min="200000" 
            max="10000000" 
            step="100000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value, 10)])}
            className={styles.slider} 
          />
        </div>
      </div>

      {/* Active Filter Chips */}
      <div className={styles.activeChips}>
        {propertyType !== 'All' && (
          <div className={styles.chip}>
            {propertyType} <X size={12} onClick={() => setPropertyType('All')} />
          </div>
        )}
        {bedrooms !== 'All' && (
          <div className={styles.chip}>
            {bedrooms} Beds <X size={12} onClick={() => setBedrooms('All')} />
          </div>
        )}
        {location !== 'All' && (
          <div className={styles.chip}>
            {location} <X size={12} onClick={() => setLocation('All')} />
          </div>
        )}
      </div>
    </div>
  );
};
