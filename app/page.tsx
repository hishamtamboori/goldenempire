import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductCard, Photograph } from "@/components/ProductCard";
import { Closing, Eyebrow } from "@/components/Shared";
import { Reveal } from "@/components/Reveal";
import { Showcase } from "@/components/Showcase";
import { Icon } from "@/components/Icon";
import { brandSlug, brands, copy } from "@/data/content";
import { config, whatsapp } from "@/data/config";
import { instagramPhotos, products } from "@/data/products";
import { pageMetadata } from "@/data/metadata";
export const metadata = pageMetadata(copy.seo.home, copy.seo.description, "/");
const trustIcons = ["diamond", "shield", "petal", "pin", "sparkle"] as const;
const storyPhoto = {
  src: "/images/vancleef-celestial motif necklace.webp",
  alt: "Van Cleef & Arpels Celestial 10 Motif Necklace in editorial setting",
  position: "center",
};
export default function Home() {
  return (
    <>
      <Hero />
      <section id="signature" className="section wrap">
        <Reveal>
          <div className="section-header">
            <div>
              <Eyebrow>{copy.featured.eyebrow}</Eyebrow>
              <h2>{copy.featured.title}</h2>
            </div>
            <Link prefetch={false} href="/collection" className="text-link">
              {copy.actions.viewAll}
            </Link>
            <span className="rule" />
          </div>
        </Reveal>
        <Reveal className="stagger">
          <div className="product-grid">
            {products
              .filter((p) => p.featured)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </div>
        </Reveal>
      </section>
      <Showcase />
      <section className="category-section">
        <div className="section wrap">
          <Reveal>
            <Eyebrow>{copy.categories.eyebrow}</Eyebrow>
            <h2>{copy.categories.title}</h2>
          </Reveal>
          <Reveal className="stagger">
          <div className="category-grid">
            {brands.map((b) => {
              const match = products.find((p) => p.brand === b);
              return (
                <Link
                  prefetch={false}
                  key={b}
                  href={`/brands/${brandSlug(b)}`}
                  className="category-tile skeleton"
                >
                  {match && (
                    <Photograph
                      photo={match.images[0]}
                      sizes="(max-width: 700px) 45vw, 23vw"
                    />
                  )}
                  <span>{b}</span>
                </Link>
              );
            })}
          </div>
          </Reveal>
        </div>
      </section>
      <section className="story-section">
        <div className="story-photo">
          <Photograph
            photo={storyPhoto}
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>
        <div className="story-copy">
          <Reveal>
            <Eyebrow>{copy.story.eyebrow}</Eyebrow>
            <h2>{copy.story.title}</h2>
            <p>{copy.story.text}</p>
            <Link prefetch={false} className="btn btn-outline" href="/about">
              {copy.actions.story}
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section wrap trust">
        <Reveal>
          <Eyebrow>{copy.trust.eyebrow}</Eyebrow>
          <h2>{copy.trust.title}</h2>
          <span className="rule" />
        </Reveal>
        <Reveal className="stagger">
        <div className="trust-grid">
          {copy.trust.items.map(([t, d], i) => (
            <div key={t}>
              <Icon name={trustIcons[i]} size={32} />
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
        </Reveal>
      </section>
      <section className="voices">
        <div className="wrap">
          <Eyebrow>{copy.voices.eyebrow}</Eyebrow>
          <h2>{copy.voices.title}</h2>
          {copy.voices.entries.length ? (
            copy.voices.entries.map((v) => (
              <blockquote key={v.quote}>
                {v.quote}
                <cite>{v.attribution}</cite>
              </blockquote>
            ))
          ) : (
            <>
              <p>{copy.voices.empty}</p>
              <a
                href={whatsapp(copy.voices.message)}
                className="text-link"
                target="_blank"
                rel="noreferrer"
              >
                {copy.voices.share}
              </a>
            </>
          )}
        </div>
      </section>
      <section className="section wrap">
        <div className="section-header">
          <div>
            <Eyebrow>{copy.instagram.eyebrow}</Eyebrow>
            <h2>{copy.instagram.title}</h2>
          </div>
          <a
            className="text-link social"
            href={config.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="instagram" size={16} />
            {copy.handle}
          </a>
        </div>
        <div className="insta-strip">
          {instagramPhotos.map((p) => (
            <a
              key={p.src}
              href={config.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={copy.actions.instagram}
            >
              <Photograph photo={p} sizes="(max-width: 650px) 38vw, 20vw" />
            </a>
          ))}
        </div>
      </section>
      <Closing />
    </>
  );
}
