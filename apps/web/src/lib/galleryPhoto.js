/** Primary file field: original when present, else legacy preview field. */
export function galleryFileField(photo) {
  if (photo?.original) return 'original';
  if (photo?.photo) return 'photo';
  return null;
}

export function galleryPhotoUrl(pb, photo, { thumb } = {}) {
  const field = galleryFileField(photo);
  if (!field) return null;
  return pb.files.getURL(photo, photo[field], thumb ? { thumb } : undefined);
}

/** Full-resolution URL for lightbox, slideshow, and downloads. */
export function galleryFullUrl(pb, photo) {
  return galleryPhotoUrl(pb, photo);
}
