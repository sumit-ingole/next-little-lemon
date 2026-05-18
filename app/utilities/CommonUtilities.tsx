"use client";

import React, { useState, useEffect } from "react";

interface LazyImageProps {
  imageName: string;
  className?: string;
  [key: string]: any;
}

const LazyImage: React.FC<LazyImageProps> = ({ imageName, ...restProps }) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true; // Flag to prevent state updates on unmounted component

    /**
     * Dynamically loads an image asset using Next.js image import pattern.
     * @param {string} assetName - The name of the image file (e.g., 'bruschetta.svg', 'pizza.png').
     * Assumes images are directly inside public/images/menu/.
     * @returns {Promise<string|null>} A promise that resolves to the image URL string,
     * or null if the image fails to load.
     */
    const lazyLoadAsset = (assetName: string): Promise<string | null> => {
      try {
        // For Next.js, assets in public folder are served from /
        const imageUrl = `/images/menu/${assetName}`;
        return Promise.resolve(imageUrl);
      } catch (error) {
        console.error(
          `[Asset Loader Error] Failed to construct URL for asset: ${assetName}`,
          error,
        );
        return Promise.resolve(null);
      }
    };

    const loadImage = async () => {
      setIsLoading(true);
      setError(null);
      setImageSrc(null);

      try {
        const src = await lazyLoadAsset(imageName);
        if (isMounted) {
          if (src) {
            setImageSrc(src);
          } else {
            setError(`Image "${imageName}" not found or failed to load.`);
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(`Error loading image: ${err}`);
          console.error("[Asset Loader] Error caught:", err);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadImage();

    return () => {
      isMounted = false;
    };
  }, [imageName]);

  if (isLoading) {
    return <div className="item-image-loader" {...restProps}></div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <img
      src={imageSrc || undefined}
      alt={imageName}
      onError={(e) => {
        setError(`Failed to load image: ${imageName}`);
        console.error(`[Asset Loader] Image load error for ${imageName}`);
      }}
      {...restProps}
    />
  );
};

export default LazyImage;
