"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { copy } from "@/data/content";
import { heroPhotos } from "@/data/products";
import { Enquire } from "./Shared";

const INTERVAL = 4000;

export function Hero() {
  // `turn` changes on every manual pick, so the timer restarts even on the same slide.
  const [{ slide, turn }, setState] = useState({ slide: 0, turn: 0 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const paused = hovered || focused || hidden;

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(
      () =>
        setState((s) => ({ ...s, slide: (s.slide + 1) % copy.hero.length })),
      INTERVAL,
    );
    return () => clearTimeout(timer);
  }, [slide, turn, paused]);

  return (
    <section
      className="hero"
      aria-label={copy.a11y.hero}
      // The hero fills the screen, so only the buttons and dots pause on hover;
      // otherwise a resting mouse would stop the slideshow for good.
      onPointerOver={(e) =>
        e.pointerType === "mouse" &&
        setHovered(!!(e.target as Element).closest(".btn, .slide-control"))
      }
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus pauses too; a mouse or touch click does not.
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {heroPhotos.map((photo, i) => (
        <div
          className={i === slide ? "hero-media is-current" : "hero-media"}
          key={photo.src}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            quality={75}
            fetchPriority={i === 0 ? "high" : "auto"}
            loading={i === 0 ? "eager" : "lazy"}
            sizes="(max-width: 700px) 100vw, 76vw"
            style={{ objectPosition: photo.position }}
          />
        </div>
      ))}
      <div className="hero-shade" />
      <div className="wrap hero-inner">
        {/* Announce changes only when the visitor is in control. */}
        <div className="hero-copy" aria-live={paused ? "polite" : "off"}>
          {copy.hero.map((item, i) => {
            const Title = i === 0 ? "h1" : "h2";
            const bespoke = i === 2;
            return (
              <div
                className={i === slide ? "hero-slide is-current" : "hero-slide"}
                key={item.title}
              >
                <Title className="hero-title">
                  <span className="line">
                    <span>{item.title}</span>
                  </span>{" "}
                  <em className="line">
                    <span>{item.accent}</span>
                  </em>
                </Title>
                <p className="hero-description">{item.text}</p>
                <div className="hero-actions">
                  <Enquire
                    message={
                      bespoke ? copy.messages.custom : copy.messages.general
                    }
                  />
                  <Link
                    prefetch={false}
                    className="btn btn-outline"
                    href={bespoke ? "/custom-orders" : "/collection"}
                  >
                    {bespoke ? copy.actions.custom : copy.actions.explore}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hero-bottom">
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
                  onClick={() =>
                    setState((s) => ({ slide: i, turn: s.turn + 1 }))
                  }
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
