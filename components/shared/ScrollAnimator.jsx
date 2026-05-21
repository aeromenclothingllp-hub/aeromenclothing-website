"use client";

import { useRef, useEffect, useState } from 'react';

const ScrollAnimator = ({ children, animationClass }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    // Cache the element so the cleanup can reference it even after unmount
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={inView ? animationClass : 'opacity-0'}>
      {children}
    </div>
  );
};

export default ScrollAnimator;