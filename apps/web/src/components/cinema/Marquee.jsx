import React from 'react';

export default function Marquee({ items, separator = '·', speed = 50, className = '' }) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 px-5">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-10 font-serif italic text-cream/85">
          <span>{item}</span>
          <span className="text-cream/30 not-italic font-sans">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {row}
        {row}
      </div>
    </div>
  );
}