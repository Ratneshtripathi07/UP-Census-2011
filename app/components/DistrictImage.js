'use client';

import { useState, useEffect } from 'react';

const defaultFallbackImage =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1200px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg';

export default function DistrictImage({
  src,
  alt,
  className,
  fallbackChar = 'UP',
  placeholderClassName,
}) {
  const [imgSrc, setImgSrc] = useState(src || defaultFallbackImage);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src || defaultFallbackImage);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (imgSrc !== defaultFallbackImage) {
      setImgSrc(defaultFallbackImage);
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className={placeholderClassName || ''}>
        {fallbackChar}
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={imgSrc}
      alt={alt || 'Uttar Pradesh District Landmark'}
      className={className}
      onError={handleError}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  );
}
