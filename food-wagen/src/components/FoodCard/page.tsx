// src/components/FoodCard/page.tsx
import React, { useState, useEffect, useRef } from "react";
import { Food } from "@/lib/api";

interface Props {
  food: Food;
  onEdit: () => void;
  onDelete: () => void;
}

export default function FoodCard({ food, onEdit, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);
  return (
    <article
      className="food-card bg-white rounded-2xl overflow-hidden transition shadow-sm hover:shadow-md relative"
      data-test-id={`food-card-${food.id}`}
    >
      {/* Image + price pill */}
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-56 md:h-60 object-cover"
        />
        <span className="absolute top-4 left-4 flex items-center gap-2 bg-[#FFB30E] text-white text-sm font-semibold px-3 py-1 rounded-lg shadow">
          <span className="inline-block w-5 h-5 rounded-sm bg-white/20 grid place-items-center">
            🏷️
          </span>
          ${Number(food.price).toFixed(2)}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Logo + Name + 3-dot */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              {food.restaurant_logo ? (
                <img
                  src={food.restaurant_logo}
                  alt={food.restaurant}
                  className="w-9 h-9 object-contain rounded-md bg-white p-1 shadow-sm"
                />
              ) : (
                <div className="w-9 h-9 rounded-md bg-gray-100" />
              )}
              <h3 className="food-name text-base md:text-lg font-semibold text-gray-900 truncate">
                {food.name}
              </h3>
            </div>

            {/* 3-dot actions */}
            <div ref={menuRef} className="relative">
              <button
                aria-label="More actions"
                onClick={() => setMenuOpen((v) => !v)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
              >
                ⋮
              </button>

              {menuOpen && (
                <div
                  className="absolute right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 w-40 py-2 z-10"
                  role="menu"
                >
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onEdit();
                    }}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50"
                    role="menuitem"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onDelete();
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    role="menuitem"
                    data-test-id="food-delete-btn"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center text-[#F17228]">
            <span className="mr-1">⭐</span>
            <span className="food-rating font-medium">
              {Number(food.rating).toFixed(1)}
            </span>
          </div>

          {/* Status pill */}
          <div className="mt-3">
            <span
              className={`inline-block text-sm font-semibold rounded-full px-3 py-1 shadow-sm ${
                String(food.restaurant_status).toLowerCase().includes("open")
                  ? "text-green-700 bg-green-100"
                  : "text-red-700 bg-red-100"
              }`}
            >
              {String(food.restaurant_status).toLowerCase().includes("open")
                ? "Open"
                : "Closed"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
