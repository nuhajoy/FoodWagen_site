// src/hooks/useFoods.ts
import { useState, useEffect } from "react";
import { api, Food } from "../lib/api";

export const useFoods = (search?: string) => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFoods = async () => {
    setLoading(true);
    try {
      const data = await api.getFoods(search);
      setFoods(data);
      setError(null);
    } catch (err) {
      setError("Failed to load foods. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, [search]);

  return { foods, loading, error, refresh: fetchFoods };
};
