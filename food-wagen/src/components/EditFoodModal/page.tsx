"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Loader from "./Loader";
import { validateFoodForm } from "@/lib/validation";

interface Food {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  restaurant?: {
    name: string;
    logo: string;
    status: string;
  };
}

interface EditFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  food: Food;
  onUpdate?: () => void;
}

const RESTAURANT_STATUSES = ["Open Now", "Closed"];

export default function EditFoodModal({
  isOpen,
  onClose,
  food,
  onUpdate,
}: EditFoodModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    rating: "",
    image: "",
    restaurant_name: "",
    restaurant_logo: "",
    restaurant_status: "Open Now",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && food) {
      setFormData({
        name: food.name,
        price: food.price.toString(),
        rating: food.rating.toString(),
        image: food.image,
        restaurant_name: food.restaurant?.name || "",
        restaurant_logo: food.restaurant?.logo || "",
        restaurant_status: food.restaurant?.status || "Open Now",
      });
      setErrors({});
    }
  }, [isOpen, food]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateFoodForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        price: Number.parseFloat(formData.price),
        rating: Number.parseFloat(formData.rating),
        image: formData.image,
        restaurant: {
          name: formData.restaurant_name,
          logo: formData.restaurant_logo,
          status: formData.restaurant_status,
        },
      };

      const response = await fetch(
        `https://6852821e0594059b23cdd834.mockapi.io/Food/${food.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) throw new Error("Failed to update food");

      onClose();
      onUpdate?.();
    } catch (err) {
      console.error("Error updating food:", err);
      setErrors({ submit: "Failed to update food. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      data-test-id="food-edit-modal"
    >
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Edit Food</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            data-test-id="food-edit-modal-close"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Food Name */}
          <div>
            <label
              htmlFor="food_name"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Food Name
            </label>
            <input
              type="text"
              id="food_name"
              name="name"
              placeholder="Enter food name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="food-name-input-edit"
            />
            {errors.name && (
              <div id="food-name-error" className="text-sm text-red-600 mt-1">
                {errors.name}
              </div>
            )}
          </div>

          {/* Price */}
          <div>
            <label
              htmlFor="food_price"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Price ($)
            </label>
            <input
              type="number"
              id="food_price"
              name="price"
              placeholder="Food price ($)"
              value={formData.price}
              onChange={handleChange}
              step="0.01"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="food-price-input-edit"
            />
            {errors.price && (
              <div id="food-price-error" className="text-sm text-red-600 mt-1">
                {errors.price}
              </div>
            )}
          </div>

          {/* Rating */}
          <div>
            <label
              htmlFor="food_rating"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Rating (1-5)
            </label>
            <input
              type="number"
              id="food_rating"
              name="rating"
              placeholder="Food rating"
              value={formData.rating}
              onChange={handleChange}
              min="1"
              max="5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="food-rating-input-edit"
            />
            {errors.rating && (
              <div id="food-rating-error" className="text-sm text-red-600 mt-1">
                {errors.rating}
              </div>
            )}
          </div>

          {/* Image URL */}
          <div>
            <label
              htmlFor="food_image"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Image URL
            </label>
            <input
              type="url"
              id="food_image"
              name="image"
              placeholder="Enter food image URL"
              value={formData.image}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="food-image-input-edit"
            />
            {errors.image && (
              <div id="food-image-error" className="text-sm text-red-600 mt-1">
                {errors.image}
              </div>
            )}
          </div>

          {/* Restaurant Name */}
          <div>
            <label
              htmlFor="restaurant_name"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Restaurant Name
            </label>
            <input
              type="text"
              id="restaurant_name"
              name="restaurant_name"
              placeholder="Enter restaurant name"
              value={formData.restaurant_name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="restaurant-name-input-edit"
            />
            {errors.restaurant_name && (
              <div
                id="restaurant-name-error"
                className="text-sm text-red-600 mt-1"
              >
                {errors.restaurant_name}
              </div>
            )}
          </div>

          {/* Restaurant Logo */}
          <div>
            <label
              htmlFor="restaurant_logo"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Restaurant Logo URL
            </label>
            <input
              type="url"
              id="restaurant_logo"
              name="restaurant_logo"
              placeholder="Enter restaurant logo URL"
              value={formData.restaurant_logo}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="restaurant-logo-input-edit"
            />
            {errors.restaurant_logo && (
              <div
                id="restaurant-logo-error"
                className="text-sm text-red-600 mt-1"
              >
                {errors.restaurant_logo}
              </div>
            )}
          </div>

          {/* Restaurant Status */}
          <div>
            <label
              htmlFor="restaurant_status"
              className="block text-sm font-medium text-gray-700 mb-1.5"
            >
              Restaurant Status
            </label>
            <select
              id="restaurant_status"
              name="restaurant_status"
              value={formData.restaurant_status}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              data-test-id="restaurant-status-input-edit"
            >
              {RESTAURANT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {errors.restaurant_status && (
              <div
                id="restaurant-status-error"
                className="text-sm text-red-600 mt-1"
              >
                {errors.restaurant_status}
              </div>
            )}
          </div>

          {errors.submit && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded">
              {errors.submit}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              data-test-id="food-edit-submit-btn"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader size="sm" /> Updating Food...
                </span>
              ) : (
                "Save Changes"
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              data-test-id="food-edit-cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
