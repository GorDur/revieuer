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
    img.onload = () => setSrc(imageUrl2);
    // stays as fallback if it fails
  }, [imageUrl2]);

  return (
    <img
      src={src}
      alt={title2}
      className="object-cover"
      style={{ width: "100%", height: height }}
    />
  );
};
