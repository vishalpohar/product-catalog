import type { Product } from "./types/product";
import ProductCard from "./components/ProductCard";
import CategoryFilter from "./components/CategoryFilter";

export const revalidate = 60;

async function getProducts(category?: string): Promise<Product[]> {
  const url = category
    ? `https://fakestoreapi.com/products/category/${category}`
    : "https://fakestoreapi.com/products";
  const res = await fetch(url, {
    next: { revalidate },
  });

  return res.json();
}

async function getCategories(): Promise<string[]> {
  const res = await fetch("https://fakestoreapi.com/products/categories");

  return res.json();
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(category),
    getCategories(),
  ]);
  return (
    <main className="min-h-screen p-4">
      <section>
        <p className="text-lg text-center text-gray-300 max-w-3xl mx-auto">
          Welcome to Product Catalog — your destination for exploring quality
          products across diverse categories. Browse our collections, discover
          new favorites, and find the perfect products to suit your needs.
        </p>
      </section>
      <section className="max-w-7xl mx-auto">
        <h2 className="text-xl md:text-3xl text-center text-amber-400 font-bold mt-8">
          Our Collections
        </h2>

        <CategoryFilter categories={categories} />

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
