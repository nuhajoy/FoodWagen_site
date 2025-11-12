// src/components/AddFoodModal.tsx
"use client";

import { useState } from "react";
import { api } from "../../lib/api";
import { validateFood } from "../../utils/validation";
import Loader from "../../components/Loader/page";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddFoodModal({ isOpen, onClose, onSuccess }: Props) {
  const [form, setForm] = useState({
    food_name: "",
    food_rating: 5,
    food_image: "",
    restaurant_name: "",
    restaurant_logo: "",
    restaurant_status: "Open Now" as "Open Now" | "Closed",
    price: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "food_rating" || name === "price"
          ? Number(value)
          : value,
    }));
    if (errors[name]) {
      const next = { ...errors };
      delete next[name];
      setErrors(next);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { errors, isValid } = validateFood(form);
    setErrors(errors);
    if (!isValid) return;

    setLoading(true);
    try {
      await api.createFood({ ...form, price: Number(form.price) });
      onSuccess();
      setForm({
        food_name: "",
        food_rating: 5,
        food_image: "",
        restaurant_name: "",
        restaurant_logo: "",
        restaurant_status: "Open Now",
        price: 0,
      });
      onClose();
    } catch (err) {
      setErrors({ submit: "Failed to add food" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full  max-w-md p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-orange-500 mb-4 text-center">
          Add a meal
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="food_name" className="font-semibold"></label>
            {errors.food_name && (
              <span className="text-red-600 text-sm">
                Food name is required
              </span>
            )}
            <input
              id="food_name"
              name="food_name"
              type="text"
              placeholder="Food name"
              className="border rounded-md px-3 py-2 text-black"
              value={form.food_name}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="food_rating" className="font-semibold">
              Food rating
            </label>
            {errors.food_rating && (
              <span className="text-red-600 text-sm">
                Rating must be between 1 and 5
              </span>
            )}
            <input
              id="food_rating"
              name="food_rating"
              type="number"
              step="0.1"
              min={1}
              max={5}
              placeholder="Food rating"
              className="border rounded-md px-3 py-2  text-black"
              value={form.food_rating}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="food_image" className="font-semibold">
              Food image (link)
            </label>
            {errors.food_image && (
              <span className="text-red-600 text-sm">
                Food image URL is required
              </span>
            )}
            <input
              id="food_image"
              name="food_image"
              type="url"
              placeholder="Food image (link)"
              className="border rounded-md px-3 py-2  text-black"
              value={form.food_image}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="restaurant_name" className="font-semibold">
              Restaurant name
            </label>
            {errors.restaurant_name && (
              <span className="text-red-600 text-sm">
                Restaurant name is required
              </span>
            )}
            <input
              id="restaurant_name"
              name="restaurant_name"
              type="text"
              placeholder="Restaurant name"
              className="border rounded-md px-3 py-2  text-black"
              value={form.restaurant_name}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="restaurant_logo" className="font-semibold">
              Restaurant logo (link)
            </label>
            {errors.restaurant_logo && (
              <span className="text-red-600 text-sm">
                Restaurant logo URL is required
              </span>
            )}
            <input
              id="restaurant_logo"
              name="restaurant_logo"
              type="url"
              placeholder="Restaurant logo (link)"
              className="border rounded-md px-3 py-2  text-black"
              value={form.restaurant_logo}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="restaurant_status" className="font-semibold">
              Restaurant status (open/close)
            </label>
            {errors.restaurant_status && (
              <span className="text-red-600 text-sm">
                Select a valid status
              </span>
            )}
            <select
              id="restaurant_status"
              name="restaurant_status"
              className="border rounded-md px-3 py-2  text-black"
              value={form.restaurant_status}
              onChange={handleChange}
            >
              <option value="Open Now">Open Now</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="price" className="font-semibold">
              Price
            </label>
            {errors.price && (
              <span className="text-red-600 text-sm">
                Price must be a positive number
              </span>
            )}
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min={0}
              placeholder="Price"
              className="border rounded-md px-3 py-2  text-black"
              value={form.price}
              onChange={handleChange}
            />
          </div>

          {errors.submit && (
            <div className="text-red-600 text-sm">{errors.submit}</div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
            >
              {loading ? "Adding..." : "Add"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 py-3 rounded-lg text-black"
            >
              Cancel
            </button>
          </div>
        </form>

        {loading && (
          <div className="mt-4">
            <Loader />
          </div>
        )}
      </div>
    </div>
  );
}
