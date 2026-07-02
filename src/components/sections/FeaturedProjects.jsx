import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Bed, Maximize } from 'lucide-react';
import { featuredProjects } from '../../data/featuredProjects';
import styles from './FeaturedProjects.module.css';

export const FeaturedProjects = () => {
  const [activeId, setActiveId] = useState(featuredProjects[0].id);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Featured Projects</h2>
          <p className={styles.subtitle}>Curated selections of our most exceptional properties</p>
        </div>

        <div className={styles.accordionContainer}>
          {featuredProjects.map((project) => {
            const isActive = activeId === project.id;

            return (
              <motion.div
                key={project.id}
                className={`${styles.card} ${isActive ? styles.active : styles.inactive}`}
                onHoverStart={() => setActiveId(project.id)}
                onClick={() => setActiveId(project.id)}
                layout
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.img
                  src={project.coverImage}
                  alt={project.title}
                  className={styles.bgImage}
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                <div className={`${styles.overlay} ${isActive ? styles.overlayActive : ''}`} />

                {/* Content */}
                <div className={styles.content}>
                  <div className={styles.topInfo}>
                    {isActive && (
                      <motion.span 
                        className={styles.statusBadge}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {project.status}
                      </motion.span>
                    )}
                  </div>

                  <div className={styles.bottomInfo}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    
                    {!isActive ? (
                      <motion.div 
                        className={styles.collapsedLocation}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <MapPin size={14} />
                        <span>{project.location}</span>
                      </motion.div>
                    ) : (
                      <motion.div 
                        className={styles.expandedDetails}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                      >
                        <div className={styles.locationPrice}>
                          <div className={styles.location}>
                            <MapPin size={16} />
                            <span>{project.location}</span>
                          </div>
                          <div className={styles.price}>{project.startingPrice}</div>
                        </div>

                        <p className={styles.description}>{project.shortDescription}</p>

                        <div className={styles.metrics}>
                          <div className={styles.metric}>
                            <Bed size={16} />
                            <span>{project.bedrooms} Beds</span>
                          </div>
                          <div className={styles.metric}>
                            <Maximize size={16} />
                            <span>{project.area}</span>
                          </div>
                        </div>

                        <a href={project.slug} className={styles.ctaButton} data-cursor="pointer">
                          View Details <ArrowRight size={16} />
                        </a>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
