import type { Product } from "./types/product";
import ProductCard from "./components/ProductCard";

export const revalidate = 60;

async function getProducts(): Promise<Product[]> {
  const url = "https://fakestoreapi.com/products";
  const res = await fetch(url, {
    next: { revalidate },
  });

  return res.json();
}

export default async function Home() {
  const products = await getProducts();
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
        <h2 className="text-xl md:text-3xl text-center text-amber-400 font-bold my-8">
          Our Collections
        </h2>

        <div className="w-full grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
