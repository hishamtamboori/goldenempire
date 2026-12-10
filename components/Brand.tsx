import Link from "next/link";
import Image from "next/image";
import { copy } from "@/data/content";

export function Brand() {
  return (
    <Link prefetch={false} href="/" className="brand" aria-label={copy.brand}>
      <Image
        src="/logo-mark.png"
        alt=""
        width={40}
        height={40}
        className="emblem"
        priority
      />
      <span>
        <span className="brand-name">{copy.brand}</span>
        <small>{copy.descriptor}</small>
      </span>
    </Link>
  );
}
