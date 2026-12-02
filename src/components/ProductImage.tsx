import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { Product } from '../types';

interface ProductImageProps {
  product: Product;
  className?: string;
  aspectClass?: string;
  compact?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  product,
  className = '',
  aspectClass = 'h-[190px] w-full',
  compact = false,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [product.imageUrl, product.id]);

  const showAuthenticImage = Boolean(product.imageUrl && product.imageUrl.trim()) && !hasError;

  if (showAuthenticImage) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F4F9FE] border-b border-[#E2E8F0]/70 ${aspectClass} ${className}`}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-contain ${compact ? 'p-1' : 'p-2.5'} transition-transform duration-300 group-hover:scale-[1.03]`}
        />
      </div>
    );
  }

  if (compact) {
    return (
      <div
        title="Image unavailable"
        className={`flex flex-col items-center justify-center bg-[#F4F9FE] px-1 text-center text-[#4A6078] ${aspectClass} ${className}`}
      >
        <ImageOff className="h-4 w-4 text-[#6B7E93]" />
        <span className="mt-0.5 text-[9px] font-medium leading-tight text-[#6B7E93]">
          No image
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center bg-[#F4F9FE] border-b border-[#E2E8F0]/70 px-5 text-center ${aspectClass} ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6E4F0] bg-white text-[#4A6078]">
        <ImageOff className="h-5 w-5 text-[#347DB7]" />
      </div>
      <p className="mt-2.5 text-xs font-bold text-[#174F80]">
        Image unavailable
      </p>
      <p className="mt-0.5 max-w-[220px] truncate text-[11px] text-[#4A6078]">
        {product.shortName}
      </p>
    </div>
  );
};
