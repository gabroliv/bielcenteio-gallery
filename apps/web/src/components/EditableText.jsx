// DEPRECATED: This file has been intentionally emptied.
// Horizons visual editor automatically instruments native HTML elements.
// Please use standard native HTML elements (<h1>, <p>, <span>) directly in your components.

import React from 'react';

export default function EditableText({ children, tag = 'span', ...rest }) {
  const Tag = tag;
  return <Tag {...rest}>{children}</Tag>;
}