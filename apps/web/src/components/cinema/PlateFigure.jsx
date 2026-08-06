import React from 'react';
import { motion } from 'framer-motion';

export function PlateCaption({ name, handle }) {
  return (
    <figcaption className="mt-3">
      <div className="flex items-end justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-cream/55">
        <span className="font-mono">{name}</span>
        <span className="text-right font-mono text-cream/45">{handle}</span>
      </div>
    </figcaption>
  );
}

export default function PlateFigure({ src, name, handle, alt, index = 0, align = 'left' }) {
  const colClass = align === 'right'
    ? 'col-span-12 md:col-span-7 md:col-start-6'
    : 'col-span-12 md:col-span-7 md:col-start-1';

  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
      transition={{ duration: 1.1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${colClass}`}
    >
      <div className="relative overflow-hidden bg-cream/[0.04] aspect-[3/4]">
        <img
          src={src}
          alt={alt || name}
          loading="lazy"
          className="w-full h-full object-cover cinema-img transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
      <PlateCaption name={name} handle={handle} />
    </motion.figure>
  );
}
