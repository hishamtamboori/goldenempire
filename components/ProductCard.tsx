import Link from "next/link";
import type { Product, Photo } from "@/data/products";
import { getImageProps } from "next/image";
import { copy } from "@/data/content";
import { Enquire } from "./Shared";
export function Photograph({
  photo,
  sizes,
  eager = false,
}: {
  photo: Photo;
  sizes: string;
  eager?: boolean;
}) {
  // Emit responsive Next.js image URLs without hydrating a component for each thumbnail.
  const { props } = getImageProps({
    src: photo.src,
    alt: photo.alt,
    fill: true,
    sizes,
    loading: eager ? "eager" : "lazy",
    style: {
      objectFit: "cover",
      objectPosition: photo.position,
      ...(photo.zoom ? { transform: `scale(${photo.zoom})` } : {}),
    },
  });
  return <img {...props} />;
}
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link
        prefetch={false}
        href={`/collection/${product.slug}`}
        className="product-link"
      >
        <div className="product-image">
          <Photograph
            photo={product.images[0]}
            sizes="(max-width: 420px) 94vw, (max-width: 950px) 46vw, 24vw"
          />
          <span className="purity-tag">{product.purity}</span>
        </div>
        <p className="card-category">
          {product.brand} · {product.category}
        </p>
        <h3>{product.name}</h3>
      </Link>
      <p className="card-desc">{product.summary}</p>
      <Enquire
        className="card-enquire"
        message={copy.messages.product(product.name)}
      />
    </article>
  );
}
