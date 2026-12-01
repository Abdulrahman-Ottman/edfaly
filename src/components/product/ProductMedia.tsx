import { useState, type CSSProperties } from 'react';
import type { CardDesign, Product } from '@/data/types';
import { getCategoryById } from '@/lib/catalog';
import { asset } from '@/lib/asset';

/** Product artwork has its own canvas; compact BrandTile thumbnails stay in admin tables. */
export function ProductMedia({ product, design }: { product: Product; design: CardDesign }) {
  const [failedSource, setFailedSource] = useState<string>();
  const imageSource = asset(product.coverImage ?? product.logo);
  const hasImage = !!imageSource && imageSource !== failedSource;
  const category = getCategoryById(product.category);
  return <div
    className={`product-media ${hasImage ? 'product-media--image' : 'product-media--placeholder'} product-media--${design.imageFit ?? 'cover'}`}
    style={{ '--product-media-ratio': design.imageRatio === 'square' ? '1 / 1' : '16 / 10' } as CSSProperties}
  >
    {hasImage ? <img
      src={imageSource}
      alt={product.name}
      width={960}
      height={600}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSource(imageSource)}
    /> : <div className="product-media-fallback" aria-hidden="true">
      <span className="product-media-orbit" />
      <span className="product-cover-wordmark">{product.brandLabel || product.nameEn || product.name}</span>
      {category && <span className="product-media-category">{category.name}</span>}
    </div>}
  </div>;
}
