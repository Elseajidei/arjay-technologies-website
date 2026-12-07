import React, { useEffect, useState } from 'react';

interface ChapterVeilProps {
  transitionId: number;
  direction: 'forward' | 'backward';
}

/**
 * Non-blocking layered visual reveal curtain that sweeps horizontally on page navigation
 * without delaying route switches or obstructing clicks.
 */
export const ChapterVeil: React.FC<ChapterVeilProps> = ({ transitionId, direction }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (transitionId === 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 500);

    return () => window.clearTimeout(timer);
  }, [transitionId]);

  if (!visible) return null;

  return (
    <div
      key={transitionId}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-40 overflow-hidden ${
        direction === 'forward' ? 'chapter-veil-forward' : 'chapter-veil-backward'
      }`}
    >
      <div className="w-full h-full bg-gradient-to-r from-[#073B4C]/90 via-[#087E8B]/75 to-transparent" />
      <div
        className={`absolute inset-y-0 w-[3px] bg-gradient-to-b from-[#35B6C8] via-[#B9975B] to-[#35B6C8] ${
          direction === 'forward' ? 'right-0' : 'left-0'
        }`}
      />
    </div>
  );
};
