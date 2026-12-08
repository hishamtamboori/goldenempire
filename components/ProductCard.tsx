import Link from "next/link";
import type { Product, Photo } from "@/data/products";
import { getImageProps } from "next/image";
import { copy } from "@/data/content";
import { Enquire } from "./Shared";
import { Icon } from "./Icon";
import { QuickView } from "./QuickView";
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
      objectFit: photo.fit ?? "contain",
      objectPosition: photo.position,
      ...(photo.zoom ? { transform: `scale(${photo.zoom})` } : {}),
    },
  });
  return <img {...props} />;
}
export function Stone({ children }: { children: React.ReactNode }) {
  return (
    <p className="stone">
      <Icon name="diamond" size={14} />
      <span>{children}</span>
    </p>
  );
}
export function ProductCard({ product }: { product: Product }) {
  const href = `/collection/${product.slug}`;
  return (
    <article className="product-card">
      <div className="product-media">
        {/* Duplicates the title link below, so keyboard users skip it. */}
        <Link
          prefetch={false}
          href={href}
          className="product-link"
          tabIndex={-1}
        >
          <div className="product-image skeleton">
            <Photograph
              photo={product.images[0]}
              sizes="(max-width: 599px) 94vw, (max-width: 999px) 46vw, (max-width: 1279px) 31vw, 23vw"
            />
            <span className="sweep" />
          </div>
        </Link>
        <span className="purity-tag" title={copy.product.carat(product.purity)}>
          {copy.product.metal(product.purity)}
        </span>
        <div className="card-actions">
          <Link
            prefetch={false}
            href={href}
            className="btn"
            aria-label={`${copy.actions.discover} ${product.name}`}
          >
            {copy.actions.discover}
          </Link>
          <QuickView product={product} />
        </div>
      </div>
      <Link prefetch={false} href={href} className="product-link">
        <p className="card-category">{product.brand}</p>
        <h3>{product.name}</h3>
      </Link>
      <Stone>{product.stones}</Stone>
      <p className="card-desc">{product.summary}</p>
      <Enquire
        className="card-enquire"
        message={copy.messages.product(product.name)}
      />
    </article>
  );
}
