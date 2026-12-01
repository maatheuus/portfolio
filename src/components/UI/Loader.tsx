'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 2400;
const HOLD_AT_100_MS = 420;

export default function Loader() {
  const pathname = usePathname();
  const hasRunRef = useRef(false);
  const [loading, setLoading] = useState(pathname === '/');
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Only play the intro curtain on the homepage's first load.
    if (hasRunRef.current || pathname !== '/') {
      setLoading(false);
      return;
    }

    hasRunRef.current = true;
    const start = performance.now();
    let rafId = 0;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      // Smooth ease-in-out quad so the numbers climb steadily
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => {
          setLoading(false);
        }, HOLD_AT_100_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex h-[100dvh] flex-col justify-between bg-primary-black p-6 sm:p-12"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-primary-lightgrey">
            <span>
              M<span className="text-secondary-yellow">AA</span>T
            </span>
            <span>Portfolio</span>
          </div>

          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.2em] text-primary-grey sm:text-xs">
                <span>Frontend Engineer</span>
                <span>Brazil</span>
              </div>

              <div className="flex items-baseline gap-1 font-alice tabular-nums">
                <span className="text-6xl leading-none text-primary-white sm:text-9xl">
                  {String(count).padStart(2, '0')}
                </span>
                <span className="text-xl text-secondary-yellow sm:text-3xl">%</span>
              </div>
            </div>

            <div className="h-px w-full overflow-hidden bg-zinc-800">
              <motion.div
                className="h-full bg-secondary-yellow"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
