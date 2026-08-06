import { HERO_IMAGE, featuredClients } from '@/data/homePlates';

const CDN = 'https://horizons-cdn.hostinger.com/e7f72f54-fa92-4da0-96ea-a63a054650c8';

export const pressPortraits = [
  {
    src: HERO_IMAGE,
    filename: 'gabriel-oliveira-yasmine-carvalho-portrait.jpg',
    credit: 'Yasmine Carvalho',
  },
  {
    src: `${CDN}/bielcenteio-3-jYdCg.jpg`,
    filename: 'gabriel-oliveira-anna-joyce-portrait.jpg',
    credit: 'Anna Joyce',
  },
  {
    src: `${CDN}/bielcenteio-7-3VzLy.jpg`,
    filename: 'gabriel-oliveira-dynamo-live.jpg',
    credit: 'Dynamo',
  },
  {
    src: `${CDN}/bielcenteio-3-RUy1d.jpg`,
    filename: 'gabriel-oliveira-photographer-portrait.jpg',
    credit: 'Gabriel Oliveira',
  },
  {
    src: `${CDN}/miflisboa-5-oXHJo.jpg`,
    filename: 'gabriel-oliveira-edivaldo-simao-live.jpg',
    credit: 'Edivaldo Simão',
  },
];

export { featuredClients as pressClients };

export const pressContact = {
  email: 'contacto@bielcenteio.com',
  phone: '+351934688734',
  phoneDisplay: '+351 934 688 734',
  instagram: 'https://instagram.com/bielcenteio',
  instagramHandle: '@bielcenteio',
  behance: 'https://behance.net/gabrolivc',
  behanceHandle: 'gabrolivc',
  website: 'https://bielcenteio.com',
};

export async function downloadImage(url, filename) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(objectUrl);
}

export async function downloadAllPortraits(portraits, onProgress) {
  for (let i = 0; i < portraits.length; i += 1) {
    await downloadImage(portraits[i].src, portraits[i].filename);
    onProgress?.(i + 1, portraits.length);
    if (i < portraits.length - 1) {
      await new Promise(r => setTimeout(r, 400));
    }
  }
}

export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(objectUrl);
}
