// Visual content (text, image URLs) has been removed to allow direct visual editing in Horizons.
// This file now only contains structural metadata required for layout and routing.

export const portfolio = {
  chapters: [
    {
      id: 'portraits',
      number: '01',
      plates: [
        { aspect: 'portrait', size: 'wide' },
        { aspect: 'portrait', size: 'half-right' },
        { aspect: 'portrait', size: 'half-left' },
        { aspect: 'wide', size: 'full' },
      ],
    },
    {
      id: 'cielo-negro',
      number: '02',
      plates: [
        { aspect: 'cinemascope', size: 'full' },
        { aspect: 'portrait', size: 'half-left' },
        { aspect: 'portrait', size: 'half-right' },
        { aspect: 'wide', size: 'full' },
        { aspect: 'portrait', size: 'half-right' },
      ],
    },
    {
      id: 'aesop-cdmx',
      number: '03',
      plates: [
        { aspect: 'wide', size: 'full' },
        { aspect: 'portrait', size: 'half-left' },
        { aspect: 'square', size: 'half-right' },
        { aspect: 'cinemascope', size: 'full' },
      ],
    },
    {
      id: 'films',
      number: '04',
      plates: [
        { aspect: 'cinemascope', size: 'full' },
        { aspect: 'cinemascope', size: 'full' },
        { aspect: 'cinemascope', size: 'full' },
      ],
    },
    {
      id: 'cronicas',
      number: '05',
      plates: [
        { aspect: 'portrait', size: 'half-left' },
        { aspect: 'wide', size: 'half-right' },
        { aspect: 'cinemascope', size: 'full' },
        { aspect: 'square', size: 'half-right' },
      ],
    },
  ],
};

export const NAV = portfolio.chapters.map((c) => ({
  id: c.id,
  number: c.number,
}));