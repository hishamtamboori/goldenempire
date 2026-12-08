"use client";
import { useState } from "react";
import { Photograph } from "./ProductCard";
import { copy } from "@/data/content";
import type { Photo } from "@/data/products";
export function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery" aria-label={copy.product.gallery}>
      <div className="gallery-main skeleton">
        <Photograph
          photo={photos[active]}
          sizes="(max-width: 700px) 100vw, 50vw"
          eager
        />
      </div>
      {photos.length > 1 && (
        <div className="thumbnails">
          {photos.map((p, i) => (
            <button
              type="button"
              key={i}
              aria-label={
                p.zoom ? copy.product.detail : copy.a11y.thumb + " " + (i + 1)
              }
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Photograph photo={p} sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
