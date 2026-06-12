"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { Product } from "../types/product";
import { formatPrice } from "../lib/formatters";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <motion.div
        className="overflow-hidden bg-white/5 border-2 border-white/50 rounded-xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -5, scale: 1.02 }}
        transition={{ duration: 0.3 }}>
        <div className="bg-white/5">
          <Image
            src={product.image}
            alt={product.title}
            width={220}
            height={180}
            sizes="
              (max-width: 768px) 50vw,
              (max-width: 1024px) 33vw,
              220px
            "
            className="w-full h-64 object-contain p-4"
          />
        </div>
        <div className="flex flex-col gap-2 p-4">
          <p className="text-xs sm:text-base">{product.title.slice(0, 20)}</p>
          <p className="text-sm sm:text-base">{formatPrice(product.price)}</p>
        </div>
      </motion.div>
    </Link>
  );
}
