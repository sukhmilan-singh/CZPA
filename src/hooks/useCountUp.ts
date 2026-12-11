/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';

/**
 * Animates a numeric value:
 * - On first mount: 0 -> targetValue over duration (default 400ms)
 * - On subsequent updates: last displayed value -> new target over 250ms
 * - Discrete pixel-like stepped easing (steps 8)
 * - Returns targetValue immediately if prefers-reduced-motion is active.
 */
export function useCountUp(targetValue: number, initialDuration: number = 400, decimals: number = 2): string {
  const [displayValue, setDisplayValue] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return targetValue;
    }
    return 0;
  });

  const lastDisplayedRef = useRef<number>(0);
  const isFirstMountRef = useRef<boolean>(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(targetValue);
      lastDisplayedRef.current = targetValue;
      return;
    }

    const startVal = isFirstMountRef.current ? 0 : lastDisplayedRef.current;
    const endVal = targetValue;
    const duration = isFirstMountRef.current ? initialDuration : 250;
    isFirstMountRef.current = false;

    if (startVal === endVal) {
      setDisplayValue(endVal);
      lastDisplayedRef.current = endVal;
      return;
    }

    const startTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Discrete pixel-like stepped easing (steps 8)
      const steppedProgress = Math.floor(progress * 8) / 8;
      const current = startVal + (endVal - startVal) * (progress === 1 ? 1 : steppedProgress);
      setDisplayValue(current);
      lastDisplayedRef.current = current;

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(endVal);
        lastDisplayedRef.current = endVal;
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [targetValue, initialDuration]);

  return displayValue.toFixed(decimals);
}
