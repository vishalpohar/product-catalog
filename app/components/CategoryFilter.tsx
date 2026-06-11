"use client";

import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  categories: string[];
};

export default function CategoryFilter({ categories }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category");

  const handleCategoryClick = (category: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", category);

    router.push(`?${params.toString()}`);
  };
  return (
    <ul className="flex justify-center flex-wrap gap-4 px-0 py-8 overflow-x-auto max-w-3xl mx-auto">
      <li>
        <button
          type="button"
          aria-label="All Categories"
          className={`px-3 py-1 text-xs sm:text-base border-2 rounded-full ${!activeCategory ? "bg-white text-gray-700 hover:bg-transparent hover:text-white" : "hover:bg-white hover:text-gray-700"}`}
          onClick={() => router.push("/")}>
          All
        </button>
      </li>
      {categories.map((category: string) => (
        <li key={category}>
          <button
            type="button"
            aria-label={`${category} category`}
            className={`px-3 py-1 text-xs sm:text-base border-2 rounded-full ${activeCategory === category ? "bg-white text-gray-700 hover:bg-transparent hover:text-white" : "hover:bg-white hover:text-gray-700"}`}
            onClick={() => handleCategoryClick(category)}>
            {category.at(0)?.toUpperCase() + category.slice(1)}
          </button>
        </li>
      ))}
    </ul>
  );
}
