// src/components/EditFoodModal.tsx
"use client";

import { useState, useEffect } from "react";
import { api, Food } from "../../lib/api";
import { validateFood } from "../../utils/validation";
import Loader from "../../components/Loader/page";

interface Props {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditFoodModal({
  id,
  isOpen,
  onClose,
  onSuccess,
}: Props) {
  const [food, setFood] = useState<Food | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen && id) {
      api.getFoods().then((foods) => {
        const item = foods.find((f) => f.id === id);
        if (item) setFood(item);
      });
    }
  }, [id, isOpen]);

  if (!isOpen || !food) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFood((prev) =>
      prev
        ? {
            ...prev,
            [name]:
              name === "rating" || name === "price"
                ? Number(value)
                : value,
          }
        : prev
    );
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { errors, isValid } = validateFood(food);
    setErrors(errors);
    if (!isValid || !food) return;

    setLoading(true);
    try {
      await api.updateFood(id, food);
      onSuccess();
      onClose();
    } catch {
      setErrors({ submit: "Failed to update" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-orange-500 mb-4 text-center">
          Edit Meal
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* compact inputs, same as Add but bound to food */}
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="font-semibold">
              Food name
            </label>
            {errors.food_name || errors.name ? (
              <span className="text-red-600 text-sm">
                Food name is required
              </span>
            ) : null}
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Food name"
              className="border rounded-md px-3 py-2  text-black"
              value={food.name}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="rating" className="font-semibold">
              Food rating
            </label>
            {errors.food_rating || errors.rating ? (
              <span className="text-red-600 text-sm">
                Rating must be between 1 and 5
              </span>
            ) : null}
            <input
              id="rating"
              name="rating"
              type="number"
              step="0.1"
              min={1}
              max={5}
              placeholder="Food rating"
              className="border rounded-md px-3 py-2  text-black"
              value={food.rating}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="image" className="font-semibold">
              Food image (link)
            </label>
            {errors.food_image || errors.image ? (
              <span className="text-red-600 text-sm">
                Food image URL is required
              </span>
            ) : null}
            <input
              id="image"
              name="image"
              type="url"
              placeholder="Food image (link)"
              className="border rounded-md px-3 py-2  text-black"
              value={food.image}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="restaurant" className="font-semibold">
              Restaurant name
            </label>
            {errors.restaurant_name || errors.restaurant ? (
              <span className="text-red-600 text-sm">
                Restaurant name is required
              </span>
            ) : null}
            <input
              id="restaurant"
              name="restaurant"
              type="text"
              placeholder="Restaurant name"
              className="border rounded-md px-3 py-2  text-black"
              value={food.restaurant}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="restaurant_logo" className="font-semibold">
              Restaurant logo (link)
            </label>
            {errors.restaurant_logo ? (
              <span className="text-red-600 text-sm">
                Restaurant logo URL is required
              </span>
            ) : null}
            <input
              id="restaurant_logo"
              name="restaurant_logo"
              type="url"
              placeholder="Restaurant logo (link)"
              className="border rounded-md px-3 py-2  text-black"
              value={food.restaurant_logo}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="restaurant_status" className="font-semibold">
              Restaurant status (open/close)
            </label>
            {errors.restaurant_status ? (
              <span className="text-red-600 text-sm">
                Select a valid status
              </span>
            ) : null}
            <select
              id="restaurant_status"
              name="restaurant_status"
              className="border rounded-md px-3 py-2  text-black"
              value={food.restaurant_status}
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
            {errors.price ? (
              <span className="text-red-600 text-sm">
                Price must be a positive number
              </span>
            ) : null}
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min={0}
              placeholder="Price"
              className="border rounded-md px-3 py-2  text-black"
              value={food.price}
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
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 py-3 rounded-lg  text-black"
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
