// Product artwork. Shows the real photo from /public/images when it loads.
// If the file is missing or fails, falls back to the original flat tone
// field with two offset discs in the product's own colour.

import { useState } from 'react';

function seeded(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return h / 1000;
}

export default function Tile({ product, className = '' }) {
  const [failed, setFailed] = useState(false);
  const s = seeded(product.id);
  const showImage = product.image && !failed;

  return (
    <div
      className={className}
      style={{ background: product.tone, position: 'relative', overflow: 'hidden' }}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      ) : (
        <>
          <b
            style={{
              background: product.swatch,
              width: '62%',
              aspectRatio: '1',
              left: `${14 + s * 16}%`,
              top: `${16 + s * 12}%`,
              opacity: 0.95,
            }}
          />
          <b
            style={{
              background: product.swatch,
              width: '30%',
              aspectRatio: '1',
              right: `${8 + s * 10}%`,
              bottom: `${10 + s * 14}%`,
              opacity: 0.45,
            }}
          />
        </>
      )}
    </div>
  );
}