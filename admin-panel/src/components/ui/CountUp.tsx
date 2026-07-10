"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface CountUpProps {
  end: number;
  prefix?: string;
  suffix?: string;
  format?: (val: number) => string;
}

export const CountUp: React.FC<CountUpProps> = ({
  end,
  prefix = "",
  suffix = "",
  format
}) => {
  const [value, setValue] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || end === 0) {
      setValue(end);
      return;
    }

    let start = 0;
    const duration = 800; // ms
    const startTime = performance.now();

    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      if (elapsed >= duration) {
        setValue(end);
        return;
      }

      // Easing out cubic: 1 - (1 - t)^3
      const progress = elapsed / duration;
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(easeProgress * end);
      
      setValue(currentVal);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [end, reducedMotion]);

  const displayVal = format ? format(value) : value.toLocaleString("en-IN");

  return (
    <span>
      {prefix}
      {displayVal}
      {suffix}
    </span>
  );
};

export default CountUp;
