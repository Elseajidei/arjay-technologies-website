import React from 'react';

/**
 * Repeats "ARJAY TECHNOLOGIES" vertically along the outer background margins
 * in Navy Blue (#000080) and deep navy (#001F3F) at clean subtle opacity,
 * strictly on one horizontal line, never interfering with foreground content.
 */
export const WatermarkLayer: React.FC = () => {
  const rows = Array.from({ length: 18 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden flex justify-between px-3 sm:px-6 lg:px-10"
    >
      {/* Left architectural margin column */}
      <div className="flex flex-col justify-between py-24 h-full">
        {rows.map((idx) => (
          <div
            key={`wm-left-${idx}`}
            className="whitespace-nowrap font-display font-semibold tracking-[0.16em] text-[12px] sm:text-[14px] text-[#000080] opacity-[0.11]"
          >
            ARJAY TECHNOLOGIES
          </div>
        ))}
      </div>

      {/* Center subtle background column visible on wider screens */}
      <div className="hidden xl:flex flex-col justify-around py-36 h-full">
        {rows.slice(0, 12).map((idx) => (
          <div
            key={`wm-mid-${idx}`}
            className="whitespace-nowrap font-display font-semibold tracking-[0.18em] text-[14px] text-[#001F3F] opacity-[0.08]"
          >
            ARJAY TECHNOLOGIES
          </div>
        ))}
      </div>

      {/* Right architectural margin column */}
      <div className="flex flex-col justify-between py-28 h-full text-right">
        {rows.map((idx) => (
          <div
            key={`wm-right-${idx}`}
            className="whitespace-nowrap font-display font-semibold tracking-[0.16em] text-[12px] sm:text-[14px] text-[#000080] opacity-[0.11]"
          >
            ARJAY TECHNOLOGIES
          </div>
        ))}
      </div>
    </div>
  );
};
