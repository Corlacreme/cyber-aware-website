"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

interface AnimatedStatProps {
  value: number;
  plus?: boolean;
}

export function AnimatedStat({ value, plus = false }: AnimatedStatProps) {
  const [currentValue, setCurrentValue] = useState(0);
  // Animate a normalized value (e.g., between 1.0 and 0.95)
  const spring = useSpring(1, { stiffness: 50, damping: 40 });

  useEffect(() => {
    // Initial animation to the target value
    spring.set(1);

    const totalCycleTime = 30000; // 30 seconds for a full up/down cycle
    const stepTime = totalCycleTime / 6; // 5 seconds per step

    const animationLoop = () => {
      // Animate down in steps
      setTimeout(() => spring.set(0.9875), stepTime * 1); // Step 1
      setTimeout(() => spring.set(0.975), stepTime * 2);  // Step 2
      setTimeout(() => spring.set(0.9625), stepTime * 3); // Step 3
      setTimeout(() => spring.set(0.95), stepTime * 4);   // Step 4 (Bottom)

      // Animate up in steps
      setTimeout(() => spring.set(0.9625), stepTime * 5); // Step 5
      setTimeout(() => spring.set(0.975), stepTime * 6);  // Step 6
      setTimeout(() => spring.set(0.9875), stepTime * 7); // Step 7
      setTimeout(() => spring.set(1), stepTime * 8);      // Step 8 (Top)
    };

    // Start the first loop
    animationLoop();

    const interval = setInterval(animationLoop, totalCycleTime);
    spring.on("change", (latest) => {
      // Scale the normalized value by the target value
      setCurrentValue(Math.round(latest * value));
    });

    return () => clearInterval(interval);
  }, [spring, value]);

  return <motion.div>{currentValue.toLocaleString()}{plus && "+"}</motion.div>;
}