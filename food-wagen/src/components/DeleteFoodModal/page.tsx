"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Loader from "./Loader";

interface DeleteFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  foodId: string;
  onUpdate?: () => void;
}

export default function DeleteFoodModal({
  isOpen,
  onClose,
  foodId,
  onUpdate,
}: DeleteFoodModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://6852821e0594059b23cdd834.mockapi.io/Food/${foodId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) throw new Error("Failed to delete food");

      onClose();
      onUpdate?.();
    } catch (err) {
      console.error("Error deleting food:", err);
      setError("Failed to delete food. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      data-test-id="food-delete-modal"
    >
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Delete Food</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={loading}
            data-test-id="food-delete-modal-close"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete this food item? This action cannot
            be undone.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              disabled={loading}
              className="flex-1 px-6 py-2.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              data-test-id="food-delete-confirm-btn"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader size="sm" /> Deleting...
                </span>
              ) : (
                "Delete Food"
              )}
            </button>
            <button
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              data-test-id="food-delete-cancel-btn"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
