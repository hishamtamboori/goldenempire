import { copy } from "@/data/content";
import { editorial } from "@/data/products";
import { pageMetadata } from "@/data/metadata";
import { Closing, Eyebrow } from "@/components/Shared";
import { Photograph } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
export const metadata = pageMetadata(
  copy.about.title,
  copy.about.description,
  "/about",
);
export default function About() {
  const t = copy.about;
  return (
    <>
      <section className="editorial-intro">
        <div className="intro-copy">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
        </div>
        <div className="intro-photo">
          <Photograph
            photo={editorial.story}
            sizes="(max-width: 700px) 100vw, 50vw"
            eager
          />
        </div>
      </section>
      <section className="section wrap editorial-grid">
        {[
          [t.craft, t.body],
          [t.values, t.valueText],
        ].map(([h, p]) => (
          <Reveal key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </Reveal>
        ))}
      </section>
      <Closing />
    </>
  );
}
