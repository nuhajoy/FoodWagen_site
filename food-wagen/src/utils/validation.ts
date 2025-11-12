// src/utils/validation.ts
export const validateFood = (data: any) => {
  const errors: Record<string, string> = {};

  // Support both snake_case and normalized keys
  const food_name = (data.food_name ?? data.name ?? "").trim();
  const food_rating = Number(data.food_rating ?? data.rating ?? 0);
  const food_image = (data.food_image ?? data.image ?? "").trim();
  const restaurant_name = (data.restaurant_name ?? data.restaurant ?? "").trim();
  const restaurant_logo = (data.restaurant_logo ?? data.restaurant_logo ?? "").trim();
  const restaurant_status = (data.restaurant_status ?? data.restaurant_status ?? "Open Now") as "Open Now" | "Closed";
  const price = Number(data.price ?? 0);

  if (!food_name) errors["food_name"] = "Food name is required";
  if (!food_rating || food_rating < 1 || food_rating > 5)
    errors["food_rating"] = "Food rating must be between 1 and 5";
  if (!food_image) errors["food_image"] = "Food image URL is required";
  if (!restaurant_name) errors["restaurant_name"] = "Restaurant name is required";
  if (!restaurant_logo) errors["restaurant_logo"] = "Restaurant logo URL is required";
  if (!["Open Now", "Closed"].includes(restaurant_status))
    errors["restaurant_status"] = "Restaurant status must be ‘Open Now’ or ‘Closed’";
  if (isNaN(price) || price <= 0) errors["price"] = "Price must be a positive number";

  return { errors, isValid: Object.keys(errors).length === 0 };
};
