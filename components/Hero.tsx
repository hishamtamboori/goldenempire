"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { copy } from "@/data/content";
import { heroPhotos } from "@/data/products";
import { Enquire, Eyebrow } from "./Shared";
import { Icon } from "./Icon";

export function Hero() {
  const [slide, setSlide] = useState(0);
  const item = copy.hero[slide],
    photo = heroPhotos[slide];
  return (
    <section className="hero" aria-label={copy.a11y.hero}>
      <div className="hero-media" key={photo.src}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          quality={75}
          fetchPriority="high"
          loading="eager"
          sizes="(max-width: 700px) 100vw, 76vw"
          style={{ objectPosition: photo.position }}
        />
      </div>
      <div className="hero-shade" />
      <div className="wrap hero-inner">
        <div className="hero-copy" aria-live="polite">
          <Eyebrow>{item.eyebrow}</Eyebrow>
          <h1>
            {item.title}
            <em>{item.accent}</em>
          </h1>
          <p className="hero-description">{item.text}</p>
          <div className="hero-actions">
            <Enquire
              message={
                slide === 2 ? copy.messages.custom : copy.messages.general
              }
            />
            <Link
              prefetch={false}
              className="btn btn-outline"
              href={slide === 2 ? "/custom-orders" : "/collection"}
            >
              {slide === 2 ? copy.actions.custom : copy.actions.explore}
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <a className="scroll-link" href="#signature">
            <span>
              <Icon name="scroll" size={15} />
            </span>
            {copy.scroll}
          </a>
          <div className="slide-control">
            <span className="slide-number">
              {String(slide + 1).padStart(2, "0")}
            </span>
            <div className="slide-tracks">
              {copy.hero.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={copy.a11y.slide + " " + (i + 1)}
                  aria-pressed={slide === i}
                  onClick={() => setSlide(i)}
                >
                  <i />
                </button>
              ))}
            </div>
            <span className="slide-total">
              {String(copy.hero.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
