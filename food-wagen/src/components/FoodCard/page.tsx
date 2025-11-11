'use client';

import React from 'react';
import Link from 'next/link';
import { Food } from '../../lib/api';

interface FoodCardProps {
  food: Food;
  onDelete: (id: string) => void;
}

function FoodCard({ food, onDelete }: FoodCardProps) {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      onDelete(food.id!);
    }
  };

  return (
    <div className="food-card" data-testid="food-card">
      <div className="food-card-image">
        <img 
          src={food.image || '/placeholder-food.jpg'} 
          alt={food.name}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-food.jpg';
          }}
        />
      </div>
      
      <div className="food-card-content">
        <h3 className="food-name">{food.name}</h3>
        <p className="food-price">${food.price}</p>
        
        {food.rating && (
          <div className="food-rating">
            <span className="food-rating-stars">{'★'.repeat(Math.floor(food.rating))}</span>
            <span className="food-rating-number">({food.rating})</span>
          </div>
        )}
        
        {food.restaurant && (
          <div className="food-restaurant">
            <img 
              src={food.restaurant.logo} 
              alt={food.restaurant.name}
              className="food-restaurant-logo"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="food-restaurant-info">
              <p className="food-restaurant-name">{food.restaurant.name}</p>
              <span className={`food-restaurant-status ${food.restaurant.status.toLowerCase().replace(' ', '-')}`}>
                {food.restaurant.status}
              </span>
            </div>
          </div>
        )}
        
        <div className="food-actions">
          <Link 
            href={`/edit/${food.id}`}
            className="food-edit-btn"
            data-testid="food-edit-btn"
          >
            Edit Food
          </Link>
          <button 
            onClick={handleDelete}
            className="food-delete-btn"
            data-testid="food-delete-btn"
          >
            Delete Food
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
