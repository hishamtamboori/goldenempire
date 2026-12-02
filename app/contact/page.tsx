import { copy } from "@/data/content";
import { config, whatsapp } from "@/data/config";
import { pageMetadata } from "@/data/metadata";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Eyebrow, Enquire } from "@/components/Shared";
export const metadata = pageMetadata(
  copy.contact.title,
  copy.contact.description,
  "/contact",
);
export default function Contact() {
  const t = copy.contact;
  return (
    <section className="section wrap">
      <div className="page-intro">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h1>{t.title}</h1>
        <p>{t.description}</p>
      </div>
      <div className="contact-layout">
        <div>
          <Enquire />
          <dl className="contact-list">
            <div>
              <dt>{t.social}</dt>
              <dd>
                <a href={config.instagram} target="_blank" rel="noreferrer">
                  {copy.handle}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.email}</dt>
              <dd>
                <a
                  href={
                    config.email
                      ? "mailto:" + config.email
                      : whatsapp(t.emailMessage)
                  }
                >
                  {config.email || t.emailFallback}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.location}</dt>
              <dd>{config.address || t.country}</dd>
            </div>
            <div>
              <dt>{t.hours}</dt>
              <dd>{config.hours || t.hoursFallback}</dd>
            </div>
          </dl>
          <iframe
            className="map"
            title={t.map}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(config.mapQuery)}&z=${config.address ? 15 : 6}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
