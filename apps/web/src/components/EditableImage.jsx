// DEPRECATED: This file has been intentionally emptied.
// Horizons visual editor automatically instruments native HTML elements.
// Please use standard native HTML <img> tags directly in your components.

import React from 'react';

export default function EditableImage({ src, alt, className = '', ...rest }) {
  return <img src={src} alt={alt} className={className} {...rest} />;
}