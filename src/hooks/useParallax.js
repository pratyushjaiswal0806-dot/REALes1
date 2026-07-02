import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';

export function useParallax(speed = 0.5) {
  const ref = useRef(null);
  
  // Track scroll position of target element relative to viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Maps scroll progress (0 when entering bottom, 1 when exiting top) to a translateY value
  // speed determines the range of movement
  const y = useTransform(scrollYProgress, [0, 1], [150 * speed, -150 * speed]);

  return { ref, y };
}
