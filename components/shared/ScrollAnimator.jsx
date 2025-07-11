"use client";

import { useRef, useEffect, useState } from 'react';

const ScrollAnimator = ({ children, animationClass }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1, // Adjust this value as needed
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.disconnect();
      }
    };
  }, []);

  return (
    <div ref={ref} className={inView ? animationClass : 'opacity-0'}>
      {children}
    </div>
  );
};

export default ScrollAnimator; 