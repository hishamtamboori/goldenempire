import Link from "next/link";
import { copy } from "@/data/content";
export default function NotFound() {
  return (
    <section className="wrap section empty-section">
      <h1>{copy.missing.title}</h1>
      <p>{copy.missing.body}</p>
      <Link prefetch={false} className="btn btn-dark" href="/collection">
        {copy.actions.explore}
      </Link>
    </section>
  );
}
