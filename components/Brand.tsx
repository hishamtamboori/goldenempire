import Link from "next/link";
import { copy } from "@/data/content";

export function Emblem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="emblem"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle} 32 32)`}
          d="M32 3 42 20 32 37 22 20Z"
        />
      ))}
      <path d="m32 18 14 14-14 14-14-14Z" strokeWidth="2" />
    </svg>
  );
}
export function Brand() {
  return (
    <Link prefetch={false} href="/" className="brand">
      <Emblem />
      <span>
        <span className="brand-name">{copy.brand}</span>
        <small>{copy.descriptor}</small>
      </span>
    </Link>
  );
}
