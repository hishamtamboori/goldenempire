"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/data/content";
import type { Product } from "@/data/products";
import { Photograph, Stone } from "./ProductCard";
import { Enquire } from "./Shared";
import { Icon } from "./Icon";

// Native modal <dialog>: traps focus, closes on Escape and returns focus to the trigger.
export function QuickView({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
  const title = "quick-view-" + product.slug;
  return (
    <>
      <button
        type="button"
        className="icon-button"
        aria-haspopup="dialog"
        aria-label={`${copy.actions.quickView}: ${product.name}`}
        onClick={() => setOpen(true)}
      >
        <Icon name="eye" />
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="quick-view"
          aria-labelledby={title}
          onClose={() => setOpen(false)}
          // Only a click on the backdrop targets the dialog element itself.
          onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        >
          <div className="quick-view-panel">
            <button
              type="button"
              className="icon-button quick-view-close"
              aria-label={copy.actions.close}
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
            <div className="quick-view-image skeleton">
              <Photograph
                photo={product.images[0]}
                sizes="(max-width: 767px) 94vw, 30rem"
              />
            </div>
            <div className="quick-view-copy">
              <p className="card-category">{product.brand}</p>
              <h2 id={title}>{product.name}</h2>
              <p className="metal">
                <abbr title={copy.product.carat(product.purity)}>
                  {copy.product.metal(product.purity)}
                </abbr>
              </p>
              <Stone>{product.stones}</Stone>
              <p className="description">{product.description}</p>
              <div className="quick-view-actions">
                <Enquire message={copy.messages.product(product.name)} />
                <Link
                  prefetch={false}
                  href={`/collection/${product.slug}`}
                  className="btn btn-outline"
                >
                  {copy.actions.discover}
                </Link>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
