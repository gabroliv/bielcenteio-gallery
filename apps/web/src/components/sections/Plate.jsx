import React from 'react';
import { motion } from 'framer-motion';
import Caption from '@/components/cinema/Caption.jsx';

const aspectClass = {
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
  wide: 'aspect-[5/3]',
  landscape: 'aspect-[16/10]',
  cinemascope: 'aspect-[12/5]',
};

const sizeClass = {
  full: 'col-span-12',
  'half-left': 'col-span-12 md:col-span-7 md:col-start-1',
  'half-right': 'col-span-12 md:col-span-7 md:col-start-6',
  'two-thirds-left': 'col-span-12 md:col-span-8 md:col-start-1',
  'two-thirds-right': 'col-span-12 md:col-span-8 md:col-start-5',
  third: 'col-span-12 md:col-span-4',
};

export default function Plate({ aspect = 'portrait', size = 'full', index = 0, plateNumber }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
      transition={{ duration: 1.1, delay: 0.05 + (index % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${sizeClass[size] || sizeClass.full}`}
    >
      <div className={`relative overflow-hidden bg-cream/[0.04] ${aspectClass[aspect] || aspectClass.portrait}`}>
        <img
          src={`https://picsum.photos/seed/plate-${plateNumber.replace('.', '-')}/1600/1200`}
          alt="Plate photograph"
          loading="lazy"
          className="w-full h-full object-cover cinema-img transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </div>
      <figcaption className="mt-3">
        <Caption left={`Plate ${plateNumber}`} right="Photograph Credit Details" />
      </figcaption>
    </motion.figure>
  );
}