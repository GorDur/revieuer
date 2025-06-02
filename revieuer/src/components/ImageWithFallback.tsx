/*
  ImageWithFallback.tsx

  Since some of the links for the images are broken, this component
  uses a placeholder image instead.
*/

import { useState, useEffect } from "react";

export const ImageWithFallback = ({
  imageUrl2,
  fallbackUrl,
  title2,
  height,
}) => {
  const [src, setSrc] = useState(fallbackUrl);

  useEffect(() => {
    if (!imageUrl2) return;

    const img = new Image();
    img.src = imageUrl2;
    img.onerror = () => setSrc(fallbackUrl);
    img.onload = () => setSrc(imageUrl2);
  }, [imageUrl2, fallbackUrl]);

  return (
    <img
      src={src}
      alt={title2}
      className="object-cover"
      style={{ width: "100%", height: height }}
      onError={() => {
        setSrc(fallbackUrl);
      }}
    />
  );
};
