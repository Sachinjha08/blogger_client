import React, { useEffect, useState } from "react";
import { FiImage } from "react-icons/fi";

// Image with a graceful gradient fallback if the URL is empty/broken.
const BlogImage = ({ src, alt = "", className = "" }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <FiImage />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
};

export default BlogImage;
