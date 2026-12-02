import { copy } from "@/data/content";
import { editorial } from "@/data/products";
import { pageMetadata } from "@/data/metadata";
import { Enquire, Eyebrow } from "@/components/Shared";
import { Photograph } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
export const metadata = pageMetadata(
  copy.custom.title,
  copy.custom.description,
  "/custom-orders",
);
export default function CustomOrders() {
  const t = copy.custom;
  return (
    <>
      <section className="editorial-intro">
        <div className="intro-copy">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <Enquire message={copy.messages.custom} />
        </div>
        <div className="intro-photo">
          <Photograph
            photo={editorial.bridal}
            sizes="(max-width: 700px) 100vw, 50vw"
            eager
          />
        </div>
      </section>
      <section className="section wrap">
        <h2>{t.process}</h2>
        <ol className="process-list">
          {t.steps.map(([title, body], index) => (
            <li key={title}>
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Reveal>
                <h3>{title}</h3>
                <p>{body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Enquire message={copy.messages.custom} />
      </section>
    </>
  );
}
