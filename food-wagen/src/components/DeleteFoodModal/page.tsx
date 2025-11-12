// src/components/DeleteFoodModal.tsx
"use client";

import { useState } from "react";
import { api } from "../../lib/api";
import Loader from "../../components/Loader/page";

interface Props {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteFoodModal({
  id,
  isOpen,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleDelete = async () => {
    setLoading(true);
    try {
      await api.deleteFood(id);
      onSuccess();
      onClose();
    } catch {
      alert("Failed to delete");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Delete Meal</h2>
        <p>
          Are you sure you want to delete this meal? Actions cannot be reversed.
        </p>
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleDelete}
            disabled={loading}
            className="food-btn flex-1 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 disabled:opacity-70"
            data-test-id="food-delete-confirm"
          >
            {loading ? "Deleting..." : "Yes"}
          </button>
          <button
            onClick={onClose}
            className="food-btn flex-1 border border-gray-300 py-3 rounded-lg text-black"
          >
            Cancel
          </button>
        </div>
        {loading && <Loader />}
      </div>
    </div>
  );
}
