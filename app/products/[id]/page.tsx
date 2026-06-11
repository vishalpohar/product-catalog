import Image from "next/image";

import { formatPrice } from "@/app/lib/formatters";
import type { Product } from "@/app/types/product";

async function getProductDetails(id: string): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);

  return res.json();
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductDetails(id);
  return (
    <main className="w-full">
      <div className="w-full flex flex-col md:flex-row items-center gap-4 max-w-7xl mx-auto p-4">
        <div className="relative">
          <Image
            src={product.image}
            alt={product.title}
            width={250}
            height={600}
            className="object-contain h-96 bg-white/80 rounded-2xl p-5"
          />
          <div className="absolute top-1 right-1 flex items-center gap-1 bg-yellow-500 border border-yellow-700 p-1 rounded-full">
            <div className="w-2 h-2 bg-gray-700 rounded-full" />
            <p className="text-xs font-bold text-gray-700">
              {product.category}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-start gap-3">
          <h1 className="text-2xl">{product.title}</h1>
          <p className="text-base text-gray-400">
            Price:{" "}
            <span className="text-xl text-white">
              {formatPrice(product.price)}
            </span>
          </p>
          <p className="text-center md:text-left max-w-3xl text-lg">
            {product.description}
          </p>
        </div>
      </div>
    </main>
  );
}
