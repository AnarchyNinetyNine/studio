'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

interface CounterProps {
  target: number;
  duration?: number;
  className?: string;
  postfix?: string;
}

const Counter = ({ target, duration = 2000, className, postfix = '' }: CounterProps) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: false, // Re-trigger every time it comes into view
    threshold: 0.1,
  });

  const hasBeenInView = useRef(false);

  useEffect(() => {
    if (inView) {
      hasBeenInView.current = true;
      let start = 0;
      const end = target;
      if (start === end) {
        setCount(end);
        return;
      };

      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentCount = Math.floor(progress * end);
        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    } else if (hasBeenInView.current) {
        // Reset when it goes out of view after being in view once
        setCount(0);
    }
  }, [inView, target, duration]);
  
  const formattedCount = target < 10 ? count.toString().padStart(2, '0') : count;

  return (
    <span ref={ref} className={className}>
      {formattedCount}{postfix}
    </span>
  );
};

export default Counter;
