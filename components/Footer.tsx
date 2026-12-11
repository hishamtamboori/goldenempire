import Link from "next/link";
import { Brand } from "./Brand";
import { Icon } from "./Icon";
import { config, whatsapp } from "@/data/config";
import { copy } from "@/data/content";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>{copy.footer.text}</p>
            <div className="footer-contact">
              <a href={"tel:" + config.phone.replace(/\s+/g, "")} className="contact-item">
                <img src="/images/icons/phone-icon.svg" alt="" aria-hidden="true" width="16" height="16" />
                <span>{config.phone}</span>
              </a>
              <a href={"mailto:" + config.email} className="contact-item">
                <img src="/images/icons/email-icon.svg" alt="" aria-hidden="true" width="16" height="16" />
                <span>{config.email}</span>
              </a>
            </div>
          </div>
          <div>
            <h3>{copy.footer.links}</h3>
            <nav aria-label={copy.a11y.footer}>
              {copy.nav.map((n) => (
                <Link prefetch={false} key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3>{copy.footer.social}</h3>
            <a
              className="social"
              href={config.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="instagram" />
              {copy.handle}
            </a>
            <a
              className="social"
              href={whatsapp(copy.messages.general)}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" />
              {copy.contact.chat}
            </a>
          </div>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} {copy.brand}. {copy.footer.rights}
        </div>
      </div>
    </footer>
  );
}
