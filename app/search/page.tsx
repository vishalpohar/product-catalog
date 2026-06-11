import type { Product } from "../types/product";
import ProductCard from "../components/ProductCard";

async function getProducts(): Promise<Product[]> {
  const url = "https://fakestoreapi.com/products";
  const res = await fetch(url, { cache: "no-store" });

  return res.json();
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const { query } = await searchParams;
  const products = await getProducts();

  const filteredProducts = products.filter((product: Product) =>
    product.title.toLowerCase().includes(query?.toLowerCase() ?? ""),
  );
  return (
    <main className="w-full max-w-7xl p-4">
      <h1 className="mb-4">Search results for "{query}"</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
