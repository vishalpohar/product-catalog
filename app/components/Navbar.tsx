"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = query.trim();

    if (!trimmed) return;
    const params = new URLSearchParams(searchParams);

    params.set("query", trimmed);

    router.push(`/search?${params.toString()}`);
  };
  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-between gap-3 p-4 bg-black/80 backdrop-blur z-50">
      <Link href="/">
        <h1 className="text-center text-sm sm:text-lg md:text-2xl font-bold bg-clip-text text-transparent animate-gradient">
          PRODUCT CATALOG
        </h1>
      </Link>
      <form
        onSubmit={handleSearch}
        className="group flex-1 flex max-w-[200px] sm:max-w-[300px] border border-white px-2 md:px-3 py-1 md:py-2 rounded-full focus-within:border-yellow-400 transition-all duration-300">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products..."
          className="flex-1 text-xs sm:text-sm outline-none"
        />
        <button type="submit" aria-label="Search" className="cursor-pointer">
          <Search className="w-4 h-4 md:w-5 md:h-5 text-white transition colors group-focus-within:text-yellow-400" />
        </button>
      </form>
    </nav>
  );
}
