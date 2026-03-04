import { useEffect, useRef, useState } from "react";
import ProductCard from "../components/UI/ProductCard";
import type { Product } from "../types";
import useAppContext from "../context/AppContext";

const PRODUCT_LIMIT = import.meta.env.VITE_PRODUCT_LIMIT;

async function loadPage(pageNumber: number): Promise<Product[]> {
  const skip = pageNumber * PRODUCT_LIMIT;
  const res = await fetch(
    `https://dummyjson.com/products?limit=${PRODUCT_LIMIT}&skip=${skip}`,
  );

  if (!res.ok) throw new Error("Failed to fetch products.");
  const data = await res.json();
  return data.products as Product[];
}

const Products = () => {
  
  const { allProducts, setAllProducts} = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  const pageRef = useRef(0);
  const loadingRef = useRef(false);

  const fetchNextPage = async (pageNumber: number) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setIsLoading(true);
    setError("");
    try {
      const next = await loadPage(pageNumber);
      setAllProducts((prev) => [...prev, ...next]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      loadingRef.current = false;
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (allProducts.length === 0) {
      fetchNextPage(0);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (loadingRef.current) return;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 300;
      if (nearBottom) {
        pageRef.current += 1;
        fetchNextPage(pageRef.current);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const q = query.trim().toLowerCase();
  const displayed = q
    ? allProducts.filter((product) => product.title.toLowerCase().includes(q))
    : allProducts;

  const skeletons = Array.from({ length: 6 });

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white md:p-6 p-4 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base md:text-2xl font-semibold text-slate-900">
              Browse curated inventory
            </h3>
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-md border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-blue-300 sm:w-64"
          />
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-600">
          {error}
        </div>
      )}

      {displayed.length === 0 && !isLoading && !error && (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500">
          No products match your search.
        </div>
      )}

      <div className="grid gap-4 md:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {isLoading &&
          skeletons.map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-4/3 bg-slate-100 animate-pulse" />
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded-full bg-slate-100 animate-pulse" />
                  <div className="h-4 w-4/5 rounded-full bg-slate-100 animate-pulse" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-3 w-20 rounded-full bg-slate-100 animate-pulse" />
                  <div className="h-3 w-16 rounded-full bg-slate-100 animate-pulse" />
                </div>
                <div className="h-px w-full bg-slate-100" />
                <div className="mt-auto flex gap-2">
                  <div className="h-9 flex-1 rounded-md bg-slate-100 animate-pulse" />
                  <div className="h-9 flex-1 rounded-md bg-slate-100 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Products;
