'use client';

import { useState, useEffect } from 'react';
import FoodCard from '../FoodCard/page';
import { foodService, Food } from '../../lib/api';
import Loader from '../Loader/page';

function FoodList() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await foodService.getFoods();
      setFoods(data);
    } catch (err) {
      setError('Failed to load foods. Please try again later.');
      console.error('Error fetching foods:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await foodService.deleteFood(id);
      setFoods(foods.filter(food => food.id !== id));
    } catch (err) {
      setError('Failed to delete food. Please try again.');
      console.error('Error deleting food:', err);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="food-error" role="alert">
        <p>{error}</p>
        <button 
          onClick={fetchFoods} 
          className="food-retry-btn"
          data-testid="food-retry-btn"
        >
          Retry
        </button>
      </div>
    );
  }

  if (foods.length === 0) {
    return (
      <div className="food-empty">
        <p>No foods available. Add some foods to get started!</p>
      </div>
    );
  }

  return (
    <div className="food-list" data-testid="food-list">
      {foods.map((food) => (
        <FoodCard 
          key={food.id} 
          food={food} 
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default FoodList;
