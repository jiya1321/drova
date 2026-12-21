import React, { useState } from 'react';
import { FALLBACK_IMG } from '../data/drovaData';

export default function SafeImg({ src, alt, className, style }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMG);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      onError={() => {
        if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
      }}
    />
  );
}
