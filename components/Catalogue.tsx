"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { brands, categories, copy, occasions, purities } from "@/data/content";
import { whatsapp } from "@/data/config";
import { ProductCard } from "./ProductCard";
import { Icon } from "./Icon";

export function Catalogue() {
  const params = useSearchParams();
  const [brand, setBrand] = useState(
    () => brands.find((b) => b === params.get("brand")) ?? "",
  );
  const [category, setCategory] = useState(
    () => categories.find((c) => c === params.get("category")) ?? "",
  );
  const [search, setSearch] = useState("");
  const [purity, setPurity] = useState("");
  const [occasion, setOccasion] = useState("");
  useEffect(() => {
    setBrand(brands.find((b) => b === params.get("brand")) ?? "");
    setCategory(categories.find((c) => c === params.get("category")) ?? "");
  }, [params]);
  const subcategories = categories;
  function updateUrl(nextBrand: string, nextCategory: string) {
    const url = new URL(window.location.href);
    if (nextBrand) url.searchParams.set("brand", nextBrand);
    else url.searchParams.delete("brand");
    if (nextCategory) url.searchParams.set("category", nextCategory);
    else url.searchParams.delete("category");
    window.history.pushState(null, "", url);
  }
  // FLIP the grid between brand/category selections where the browser supports it.
  function transition(update: () => void) {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      update();
    // A newer selection skips the running animation; that rejection is expected.
    else
      document
        .startViewTransition(() => flushSync(update))
        .ready.catch(() => {});
  }
  function selectBrand(value: string) {
    const nextCategory =
      value &&
      category &&
      !products.some((p) => p.brand === value && p.category === category)
        ? ""
        : category;
    transition(() => {
      setBrand(value);
      setCategory(nextCategory);
    });
    updateUrl(value, nextCategory);
  }
  function selectCategory(value: string) {
    transition(() => setCategory(value));
    updateUrl(brand, value);
  }
  function clear() {
    transition(() => {
      setSearch("");
      setPurity("");
      setOccasion("");
      setBrand("");
      setCategory("");
    });
    updateUrl("", "");
  }
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const results = products.filter(
    (p) =>
      (!brand || p.brand === brand) &&
      (!category || p.category === category) &&
      (!purity || p.purity === purity) &&
      (!occasion || p.occasion === occasion) &&
      normalize(
        [
          p.name,
          p.brand,
          p.category,
          p.summary,
          p.description,
          p.purity,
          p.occasion,
        ].join(" "),
      ).includes(normalize(search.trim())),
  );
  return (
    <>
      <div
        className="filter-tabs"
        role="group"
        aria-label={copy.collection.brand}
      >
        {["", ...brands].map((b) => (
          <button
            key={b}
            type="button"
            aria-pressed={brand === b}
            onClick={() => selectBrand(b)}
          >
            {b || copy.collection.allBrands}
          </button>
        ))}
      </div>
      <div
        className="filter-tabs subcategory-tabs"
        role="group"
        aria-label={copy.collection.category}
      >
        {["", ...subcategories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => selectCategory(c)}
          >
            {c || copy.collection.all}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <label className="search-box">
          <Icon name="search" />
          <span className="sr-only">{copy.collection.search}</span>
          <input
            type="search"
            placeholder={copy.collection.placeholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label className="select-box">
          <span className="sr-only">{copy.product.purity}</span>
          <select value={purity} onChange={(e) => setPurity(e.target.value)}>
            <option value="">{copy.collection.purity}</option>
            {purities.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <Icon name="down" size={14} />
        </label>
        <label className="select-box">
          <span className="sr-only">{copy.collection.occasion}</span>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
          >
            <option value="">{copy.collection.occasion}</option>
            {occasions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <Icon name="down" size={14} />
        </label>
      </div>
      <div className="results-meta">
        <p role="status">{copy.collection.count(results.length)}</p>
        {(search || brand || category || purity || occasion) && (
          <button className="text-link" onClick={clear}>
            {copy.actions.clear}
          </button>
        )}
      </div>
      {results.length ? (
        <div className="product-grid">
          {results.map((p) => (
            <div
              key={p.slug}
              className="card-slot"
              style={{ viewTransitionName: p.slug }}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-section">
          <h2>
            {category ? copy.collection.emptyCategory : copy.collection.empty}
          </h2>
          <p>{copy.collection.hint}</p>
          {category && (
            <a
              className="text-link"
              href={whatsapp(
                copy.messages.category(brand || copy.brand, category),
              )}
              target="_blank"
              rel="noreferrer"
            >
              {copy.actions.categoryEnquiry}
            </a>
          )}
        </div>
      )}
    </>
  );
}
