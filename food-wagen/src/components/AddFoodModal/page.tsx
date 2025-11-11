'use client';

import { useState } from 'react';
import { foodService, CreateFoodData } from '../../lib/api';

interface AddFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFoodAdded: () => void;
}

function AddFoodModal({ isOpen, onClose, onFoodAdded }: AddFoodModalProps) {
  const [formData, setFormData] = useState<CreateFoodData>({
    name: '',
    price: '',
    image: '',
    rating: 1,
    restaurant_name: '',
    restaurant_logo: '',
    restaurant_status: 'Open Now',
  });
  
  const [errors, setErrors] = useState<Partial<Record<keyof CreateFoodData, string>>>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CreateFoodData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Food name is required';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Food price is required';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    if (!formData.image.trim()) {
      newErrors.image = 'Food image URL is required';
    } else if (!isValidUrl(formData.image)) {
      newErrors.image = 'Please enter a valid image URL';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    if (!formData.restaurant_name.trim()) {
      newErrors.restaurant_name = 'Restaurant name is required';
    }

    if (!formData.restaurant_logo.trim()) {
      newErrors.restaurant_logo = 'Restaurant logo URL is required';
    } else if (!isValidUrl(formData.restaurant_logo)) {
      newErrors.restaurant_logo = 'Please enter a valid logo URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      await foodService.createFood(formData);
      onFoodAdded();
      resetForm();
      onClose();
    } catch (error) {
      console.error('Error adding food:', error);
      alert('Failed to add food. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      image: '',
      rating: 1,
      restaurant_name: '',
      restaurant_logo: '',
      restaurant_status: 'Open Now',
    });
    setErrors({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? Number(value) : value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof CreateFoodData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="food-modal-overlay" onClick={onClose}>
      <div className="food-modal" onClick={(e) => e.stopPropagation()}>
        <div className="food-modal-header">
          <h2>Add New Food</h2>
          <button 
            onClick={onClose} 
            className="food-modal-close"
            data-testid="food-modal-close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="food-form">
          <div className="food-form-group">
            <label htmlFor="food_name">Food Name *</label>
            <input
              type="text"
              id="food_name"
              name="food_name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter food name"
              className={errors.name ? 'food-input-error' : ''}
              disabled={loading}
            />
            {errors.name && <span id="food_name-error" className="food-error-message">{errors.name}</span>}
          </div>

          <div className="food-form-group">
            <label htmlFor="food_price">Food Price ($) *</label>
            <input
              type="number"
              id="food_price"
              name="food_price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Enter food price"
              step="0.01"
              min="0"
              className={errors.price ? 'food-input-error' : ''}
              disabled={loading}
            />
            {errors.price && <span id="food_price-error" className="food-error-message">{errors.price}</span>}
          </div>

          <div className="food-form-group">
            <label htmlFor="food_image">Food Image URL *</label>
            <input
              type="url"
              id="food_image"
              name="food_image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="Enter food image URL"
              className={errors.image ? 'food-input-error' : ''}
              disabled={loading}
            />
            {errors.image && <span id="food_image-error" className="food-error-message">{errors.image}</span>}
          </div>

          <div className="food-form-group">
            <label htmlFor="food_rating">Food Rating *</label>
            <input
              type="number"
              id="food_rating"
              name="food_rating"
              value={formData.rating}
              onChange={handleInputChange}
              placeholder="Enter food rating (1-5)"
              min="1"
              max="5"
              step="0.1"
              className={errors.rating ? 'food-input-error' : ''}
              disabled={loading}
            />
            {errors.rating && <span id="food_rating-error" className="food-error-message">{errors.rating}</span>}
          </div>

          <div className="food-form-group">
            <label htmlFor="restaurant_name">Restaurant Name *</label>
            <input
              type="text"
              id="restaurant_name"
              name="restaurant_name"
              value={formData.restaurant_name}
              onChange={handleInputChange}
              placeholder="Enter restaurant name"
              className={errors.restaurant_name ? 'food-input-error' : ''}
              disabled={loading}
            />
            {errors.restaurant_name && <span id="restaurant_name-error" className="food-error-message">{errors.restaurant_name}</span>}
          </div>

          <div className="food-form-group">
            <label htmlFor="restaurant_logo">Restaurant Logo URL *</label>
            <input
              type="url"
              id="restaurant_logo"
              name="restaurant_logo"
              value={formData.restaurant_logo}
              onChange={handleInputChange}
              placeholder="Enter restaurant logo URL"
              className={errors.restaurant_logo ? 'food-input-error' : ''}
              disabled={loading}
            />
            {errors.restaurant_logo && <span id="restaurant_logo-error" className="food-error-message">{errors.restaurant_logo}</span>}
          </div>

          <div className="food-form-group">
            <label htmlFor="restaurant_status">Restaurant Status *</label>
            <select
              id="restaurant_status"
              name="restaurant_status"
              value={formData.restaurant_status}
              onChange={handleInputChange}
              disabled={loading}
            >
              <option value="Open Now">Open Now</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div className="food-form-actions">
            <button 
              type="button" 
              onClick={onClose}
              className="food-cancel-btn"
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="food-submit-btn"
              disabled={loading}
              data-testid="food-submit-btn"
            >
              {loading ? 'Adding Food...' : 'Add Food'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFoodModal;"use client";

import type React from "react";

import { useState } from "react";
import { X } from "lucide-react";
import Loader from "./Loader";
import { validateFoodForm } from "@/lib/validation";

interface AddFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESTAURANT_STATUSES = ["Open Now", "Closed"];

export default function AddFoodModal({ isOpen, onClose }: AddFoodModalProps) {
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
        "https://6852821e0594059b23cdd834.mockapi.io/Food",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) throw new Error("Failed to add food");

      setFormData({
        name: "",
        price: "",
        rating: "",
        image: "",
        restaurant_name: "",
        restaurant_logo: "",
        restaurant_status: "Open Now",
      });
      setErrors({});
      onClose();
      // Trigger refresh by reloading page or using a callback
      window.location.reload();
    } catch (err) {
      console.error("Error adding food:", err);
      setErrors({ submit: "Failed to add food. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      data-test-id="food-add-modal"
    >
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Add Food</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            data-test-id="food-add-modal-close"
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
              data-test-id="food-name-input"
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
              data-test-id="food-price-input"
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
              data-test-id="food-rating-input"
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
              data-test-id="food-image-input"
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
              data-test-id="restaurant-name-input"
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
              data-test-id="restaurant-logo-input"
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
              data-test-id="restaurant-status-input"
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
              data-test-id="food-add-submit-btn"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader size="sm" /> Adding Food...
                </span>
              ) : (
                "Add Food"
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-6 py-2.5 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              data-test-id="food-add-cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
