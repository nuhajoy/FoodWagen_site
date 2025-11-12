// src/lib/api.ts
const API_BASE = "https://6852821e0594059b23cdd834.mockapi.io";

export interface Food {
  id: string;
  // normalized (UI) fields
  name: string;
  rating: number;
  image: string;
  restaurant: string;
  restaurant_logo: string;
  restaurant_status: "Open Now" | "Closed";
  price: number;
}

/**
 * Raw shape returned by the API can vary. Normalize it to our UI shape.
 */
function normalizeRaw(raw: any): Food {
  return {
    id: String(raw.id ?? ""),
    name:
      raw.food_name ?? raw.name ?? raw.title ?? raw.foodName ?? "Untitled Food",
    rating: Number(raw.food_rating ?? raw.rating ?? 0),
    image:
      raw.food_image ??
      raw.image ??
      raw.food_image_url ??
      raw.photo ??
      "/assets/images/placeholder-food.png",
    restaurant:
      raw.restaurant_name ??
      (raw.restaurant && (raw.restaurant.name || raw.restaurant_name)) ??
      "Unknown",
    restaurant_logo:
      raw.restaurant_logo ??
      (raw.restaurant && (raw.restaurant.logo || raw.restaurant_logo)) ??
      "",
    restaurant_status:
      raw.restaurant_status ??
      (raw.restaurant && raw.restaurant.status) ??
      "Closed",
    price: Number(raw.price ?? raw.food_price ?? 0),
  };
}

export const api = {
  async getFoods(search?: string): Promise<Food[]> {
    const url = search
      ? `${API_BASE}/Food?name=${encodeURIComponent(search)}`
      : `${API_BASE}/Food`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch foods");
    const raw = await res.json();
    // Map/normalize each returned item
    if (!Array.isArray(raw)) {
      // if API returns single object for some reason
      return [normalizeRaw(raw)];
    }
    return raw.map(normalizeRaw);
  },

  /**
   * Accepts UI-friendly object (Food minus id) or snake_case shape;
   * converts to API snake_case fields before posting.
   */
  async createFood(data: Partial<Food> & Record<string, any>): Promise<Food> {
    // convert to API expected payload (snake_case)
    const payload = {
      food_name: data.name ?? data.food_name,
      food_rating: Number(data.rating ?? data.food_rating ?? 0),
      food_image: data.image ?? data.food_image,
      restaurant_name: data.restaurant ?? data.restaurant_name,
      restaurant_logo: data.restaurant_logo ?? data.restaurant_logo,
      restaurant_status:
        data.restaurant_status ?? data.restaurantStatus ?? "Open Now",
      price: Number(data.price ?? 0),
    };

    const res = await fetch(`${API_BASE}/Food`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Failed to create food");
    const raw = await res.json();
    return normalizeRaw(raw);
  },

  async updateFood(id: string, data: Partial<Food> & Record<string, any>) {
    const payload = {
      food_name: data.name ?? data.food_name,
      food_rating: Number(data.rating ?? data.food_rating ?? 0),
      food_image: data.image ?? data.food_image,
      restaurant_name: data.restaurant ?? data.restaurant_name,
      restaurant_logo: data.restaurant_logo ?? data.restaurant_logo,
      restaurant_status:
        data.restaurant_status ?? data.restaurantStatus ?? "Open Now",
      price: Number(data.price ?? 0),
    };

    const res = await fetch(`${API_BASE}/Food/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Failed to update food");
    const raw = await res.json();
    return normalizeRaw(raw);
  },

  async deleteFood(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/Food/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete food");
  },
};
