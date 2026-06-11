"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex items-center justify-center gap-3 p-4 bg-black/80 backdrop-blur z-50">
      <Link href="/">
        <h1 className="text-center text-sm sm:text-lg md:text-2xl font-bold bg-clip-text text-transparent animate-gradient">
          PRODUCT CATALOG
        </h1>
      </Link>
    </nav>
  );
}
