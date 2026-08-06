import React from 'react';

export default function Caption({ left, right, className = '' }) {
  return (
    <div
      className={`flex items-end justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-cream/55 ${className}`}
    >
      <span className="font-mono tabular-nums">{left}</span>
      {right && <span className="text-right">{right}</span>}
    </div>
  );
}