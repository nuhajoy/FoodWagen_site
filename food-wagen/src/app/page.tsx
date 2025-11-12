"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar/page";
import FoodList from "@/components/FoodList/page";
import AddFoodModal from "@/components/AddFoodModal/page";
import { useFoods } from "@/hooks/useFoods";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [addModal, setAddModal] = useState(false);
  const { foods, loading, error, refresh } = useFoods(search);

  const handleEdit = (id: string) => {
    window.location.href = `/edit/${id}`;
  };

  const handleDelete = (id: string) => {
    window.location.href = `/delete/${id}`;
  };

  return (
    <main className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-20 py-10 bg-[#FFB30E] overflow-hidden">
        <div className="max-w-xl text-white text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Are you starving?
          </h1>
          <p className="text-lg mb-10 text-white/90">
            Within a few clicks, find meals that are accessible near you
          </p>

          {/* Search container */}
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md md:max-w-lg p-4">
            {/* Delivery / Pickup Toggle */}
            <div className="flex justify-start mb-3 border-b border-gray-200 pb-3">
              <button className="flex items-center gap-2 bg-[#F17228]/10 text-[#F17228] font-semibold px-4 py-2 rounded-lg text-sm mr-3">
                <span>🏍️</span> Delivery
              </button>
              <button className="flex items-center gap-2 text-gray-600 font-semibold px-4 py-2 rounded-lg text-sm">
                <span>🔒</span> Pickup
              </button>
            </div>

            {/* Search bar */}
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
              <div className="flex items-center px-3 text-gray-400">🔍</div>
              <input
                type="text"
                placeholder="What do you like to eat today?"
                className="flex-1 py-3 px-2 text-gray-600 text-sm outline-none bg-gray-50"
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="bg-[#F17228] hover:bg-[#d9611e] text-white font-semibold px-6 py-3 text-sm transition">
                Find Meal
              </button>
            </div>
          </div>
        </div>

        {/* Right side image */}
        <div className="relative mt-10 md:mt-0 md:ml-10 w-full max-w-[480px]">
          <img
            src="../image.png"
            alt="Bowl of noodles"
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* FEATURED MEALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10  text-black">
          Featured Meals
        </h2>
        <FoodList
          foods={foods}
          loading={loading}
          error={error}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {foods.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full shadow-md transition">
              Load more
            </button>
          </div>
        )}
      </section>

      <AddFoodModal
        isOpen={addModal}
        onClose={() => setAddModal(false)}
        onSuccess={refresh}
      />
    </main>
  );
}
