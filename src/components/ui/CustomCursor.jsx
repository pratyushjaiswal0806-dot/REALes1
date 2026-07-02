import React, { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import styles from './CustomCursor.module.css';

export const CustomCursor = () => {
  const isDesktop = useMediaQuery('(pointer: fine)');
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Position refs for mouse coordinate tracking
  const mouseCoords = useRef({ x: 0, y: 0 });
  const innerCursorRef = useRef(null);
  const outerCursorRef = useRef(null);

  // Lerp tracking for outer cursor
  const outerCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (e) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;
      if (!isVisible) {
        setIsVisible(true);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Global listener for interactive hover detection
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = target.closest(
        'a, button, select, input, textarea, [data-cursor="pointer"], [role="button"]'
      );
      
      if (isInteractive) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (!target) return;

      const isInteractive = target.closest(
        'a, button, select, input, textarea, [data-cursor="pointer"], [role="button"]'
      );

      if (isInteractive) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    // Animation loop for lerped outer cursor
    let animationFrameId;
    
    const animateCursor = () => {
      const speed = 0.15; // Lerp speed factor
      
      // Update outer coords toward mouse coords with lerp
      outerCoords.current.x += (mouseCoords.current.x - outerCoords.current.x) * speed;
      outerCoords.current.y += (mouseCoords.current.y - outerCoords.current.y) * speed;

      // Directly update DOM style for high performance
      if (innerCursorRef.current) {
        innerCursorRef.current.style.setProperty('--x', `${mouseCoords.current.x}px`);
        innerCursorRef.current.style.setProperty('--y', `${mouseCoords.current.y}px`);
      }
      if (outerCursorRef.current) {
        outerCursorRef.current.style.setProperty('--x', `${outerCoords.current.x}px`);
        outerCursorRef.current.style.setProperty('--y', `${outerCoords.current.y}px`);
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    animationFrameId = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDesktop, isVisible]);

  if (!isDesktop) return null;

  return (
    <div className={`${styles.cursorContainer} ${isVisible ? styles.visible : ''}`}>
      {/* Outer ring */}
      <div
        ref={outerCursorRef}
        className={`${styles.outerCursor} ${isHovering ? styles.outerHover : ''}`}
      />
      {/* Inner dot */}
      <div
        ref={innerCursorRef}
        className={`${styles.innerCursor} ${isHovering ? styles.innerHover : ''}`}
      />
    </div>
  );
};

export default CustomCursor;
