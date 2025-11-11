const API_BASE_URL = 'https://6852821e0594059b23cdd834.mockapi.io';

export interface Food {
  id?: string;
  name: string;
  price: string;
  image: string;
  rating?: number;
  restaurant?: {
    name: string;
    logo: string;
    status: 'Open Now' | 'Closed';
  };
}

export interface CreateFoodData {
  name: string;
  price: string;
  image: string;
  rating: number;
  restaurant_name: string;
  restaurant_logo: string;
  restaurant_status: 'Open Now' | 'Closed';
}

class FoodService {
  async getFoods(searchParam?: string): Promise<Food[]> {
    const url = searchParam 
      ? `${API_BASE_URL}/Food?name=${encodeURIComponent(searchParam)}`
      : `${API_BASE_URL}/Food`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch foods');
    }
    return response.json();
  }

  async createFood(foodData: CreateFoodData): Promise<Food> {
    const response = await fetch(`${API_BASE_URL}/Food`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: foodData.name,
        price: foodData.price,
        image: foodData.image,
        rating: foodData.rating,
        restaurant: {
          name: foodData.restaurant_name,
          logo: foodData.restaurant_logo,
          status: foodData.restaurant_status,
        },
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create food');
    }
    return response.json();
  }

  async updateFood(id: string, foodData: Partial<CreateFoodData>): Promise<Food> {
    const response = await fetch(`${API_BASE_URL}/Food/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: foodData.name,
        price: foodData.price,
        image: foodData.image,
        rating: foodData.rating,
        restaurant: foodData.restaurant_name ? {
          name: foodData.restaurant_name,
          logo: foodData.restaurant_logo,
          status: foodData.restaurant_status,
        } : undefined,
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update food');
    }
    return response.json();
  }

  async deleteFood(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/Food/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete food');
    }
  }
}

export const foodService = new FoodService();import axios from "axios";

const API_BASE = "https://6852821e0594059b23cdd834.mockapi.io/Food";

export const getFoods = async () => axios.get(API_BASE);
export const createFood = async (data: any) => axios.post(API_BASE, data);
export const updateFood = async (id: string, data: any) =>
  axios.put(`${API_BASE}/${id}`, data);
export const deleteFood = async (id: string) =>
  axios.delete(`${API_BASE}/${id}`);
