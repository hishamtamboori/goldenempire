"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { Icon } from "./Icon";
import { copy } from "@/data/content";
import { whatsapp } from "@/data/config";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // One passive listener, at most one update per frame.
    let frame = 0;
    function update() {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current)
        progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    }
    function onScroll() {
      frame ||= requestAnimationFrame(update);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);
  useEffect(() => {
    // While the full-screen menu is open, the page behind it is not reachable.
    const behind = document.querySelectorAll<HTMLElement>(
      "main, footer, .floating-wa",
    );
    behind.forEach((el) => (el.inert = open));
    const desktop = window.matchMedia("(min-width: 1180px)");
    const close = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", close);
    return () => {
      behind.forEach((el) => (el.inert = false));
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  useEffect(() => {
    function close(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header
      className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <span aria-hidden="true" className="scroll-progress" ref={progress} />
      <div className="wrap header-inner">
        <Brand />
        <nav
          className={open ? "main-nav is-open" : "main-nav"}
          aria-label={copy.a11y.nav}
          id="main-nav"
        >
          {copy.nav.map((item) => {
            const active =
              item.href === "/" ? path === "/" : path.startsWith(item.href);
            return (
              <Link
                prefetch={false}
                key={item.href}
                href={item.href}
                className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <a
            className="header-enquire"
            href={whatsapp(copy.messages.general)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={16} />
            {copy.actions.enquiry}
          </a>
          <button
            type="button"
            ref={toggle}
            className="menu-toggle"
            aria-label={open ? copy.a11y.close : copy.a11y.open}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
