import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import About from '../components/sections/About';
import Agents from '../components/sections/Agents';
import AwardsEvents from '../components/sections/AwardsEvents';
import Values from '../components/sections/Values';
import Amenities from '../components/sections/Amenities';
import CTA from '../components/sections/CTA';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

export const HomePage = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="page-transition-wrapper"
    >
      {/* Sections */}
      <Hero />
      <div className="section-divider" />
      
      <FeaturedProjects />
      <div className="section-divider" />
      
      <About />
      <div className="section-divider" />
      
      <Agents />
      <div className="section-divider" />
      
      <AwardsEvents />
      <div className="section-divider" />
      
      <Values />
      <div className="section-divider" />
      
      <Amenities />
      <div className="section-divider" />
      
      <CTA />
    </motion.div>
  );
};

export default HomePage;
