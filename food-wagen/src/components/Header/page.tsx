// src/components/Header/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

interface Props {
  onAdd?: () => void;
}

export default function Header({ onAdd }: Props = {}) {
  return (
    <header className="bg-white  py-4 px-20 flex justify-between items-center sticky top-0 z-50 shadow-md">
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.png" alt="FoodWagen" width={40} height={40} />
        <span className="text-xl font-bold text-orange-500">
          Food<span className="text-xl font-bold text-[#FFB30E]">Wagen</span>
        </span>
      </Link>
      <button
        onClick={onAdd || (() => (window.location.href = "/add"))}
        className="rounded-lg bg-white text-orange-500 px-5 py-2 font-semibold hover:bg-gray-100 transition"
        data-test-id="food-add-btn"
      >
        Add Meal
      </button>
    </header>
  );
}
