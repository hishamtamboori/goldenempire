import { copy } from "@/data/content";
import { whatsapp } from "@/data/config";
import { Icon } from "./Icon";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" className="eyebrow-mark" />
      {children}
    </p>
  );
}
export function Enquire({
  message = copy.messages.general,
  label = copy.actions.enquiry,
  className = "btn btn-gold",
}: {
  message?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={whatsapp(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="whatsapp" size={19} />
      {label}
    </a>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <div className="wrap">
        <Eyebrow>{copy.closing.eyebrow}</Eyebrow>
        <h2>{copy.closing.title}</h2>
        <p>{copy.closing.text}</p>
        <Enquire />
      </div>
    </section>
  );
}
export function JsonLd({ value }: { value: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(value).replace(/</g, "\\u003c"),
      }}
    />
  );
}
