// src/components/FoodCard/page.tsx
import React, { useState, useEffect, useRef } from "react";
import { Food } from "../../lib/api";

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
      className="food-card bg-white rounded-2xl overflow-hidden transform transition-all duration-150 hover:-translate-y-1 hover:shadow-lg relative"
      data-test-id={`food-card-${food.id}`}
      // style={{ minHeight: 360 }}
    >
      {/* Image + price pill */}
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h- object-cover"
        />
        <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          ${food.price.toFixed(2)}
        </span>
      </div>

      <div className="p-4 pb-12">
        <div className="flex items-start justify-between mb-2">
          <h3 className="food-name text-lg font-semibold">{food.name}</h3>
          <span
            className={`restaurant-status text-sm font-medium ${
              food.restaurant_status === "Open Now"
                ? "text-green-600 bg-green-50 px-2 py-0.5 rounded"
                : "text-red-600 bg-red-50 px-2 py-0.5 rounded"
            }`}
          >
            {food.restaurant_status}
          </span>
        </div>

        <p className="restaurant-name text-gray-600">{food.restaurant}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="food-rating text-sm text-yellow-600">⭐ {food.rating.toFixed(1)}</div>
          {food.restaurant_logo ? (
            <img
              src={food.restaurant_logo}
              alt={food.restaurant}
              className="w-8 h-8 object-contain rounded bg-white p-1 shadow-sm"
            />
          ) : null}
        </div>
      </div>

      {/* Bottom-right 3-dot actions menu */}
      <div className="absolute bottom-4 right-4" ref={menuRef}>
        <button
          aria-label="More actions"
          onClick={() => setMenuOpen((v) => !v)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-black "
        >
          <span className="text-xl leading-none">⋮</span>
        </button>

        {menuOpen && (
          <div
            className="mt-2 bg-white rounded-2xl shadow-lg border border-gray-200 w-44 py-2"
            role="menu"
          >
            <button
              onClick={() => { setMenuOpen(false); onEdit(); }}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50"
              role="menuitem"
            >
              Edit
            </button>
            <button
              onClick={() => { setMenuOpen(false); onDelete(); }}
              className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
              role="menuitem"
              data-test-id="food-delete-btn"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
