"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/data/content";
import { products } from "@/data/products";
import { Photograph, Stone } from "./ProductCard";
import { Reveal } from "./Reveal";

const showcaseSlugs = [
  "three-row-layered-ring",
  "sweet-hearts-ring",
  "four-row-layered-ring",
  "timeless-love-ring",
];

const pieces = showcaseSlugs.map((slug) => products.find((p) => p.slug === slug)!).filter(Boolean);

// Desktop: a sticky stage that swaps rings as invisible "steps" cross mid-screen.
// Mobile and reduced motion: the same markup, stacked (see globals.css).
export function Showcase() {
  const [active, setActive] = useState(0);
  const steps = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nodes = [...(steps.current?.children ?? [])];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive(nodes.indexOf(e.target)),
        ),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);
  return (
    <section className="showcase" aria-label={copy.showcase.label}>
      <div className="showcase-stage">
        {pieces.map((p, i) => (
          <article
            key={p.slug}
            className={i === active ? "showcase-item is-active" : "showcase-item"}
            // Keyboard users: bring a focused piece on stage. No-op when stacked.
            onFocus={() => {
              const step = steps.current?.children[i] as HTMLElement;
              if (i !== active && step.offsetHeight)
                step.scrollIntoView({ block: "center" });
            }}
          >
            <div className="wrap showcase-row">
              <Reveal>
                <div className="showcase-figure skeleton">
                  <Photograph
                    photo={p.images[0]}
                    sizes="(max-width: 767px) 90vw, 30rem"
                  />
                </div>
              </Reveal>
              <div className="showcase-copy">
                <p className="card-category">{p.brand}</p>
                <h2>{p.name}</h2>
                <Stone>
                  {p.stones}, {copy.product.metal(p.purity)}
                </Stone>
                <p>{p.summary}</p>
                <Link
                  prefetch={false}
                  className="btn btn-outline"
                  href={`/collection/${p.slug}`}
                >
                  {copy.actions.discover}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="showcase-steps" ref={steps} aria-hidden="true">
        {pieces.map((p) => (
          <div key={p.slug} />
        ))}
      </div>
    </section>
  );
}
