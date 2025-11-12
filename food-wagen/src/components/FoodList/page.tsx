// src/components/FoodList.tsx
import FoodCard from "../../components/FoodCard/page";
import Loader from "../../components/Loader/page";
import { Food } from "../../lib/api";

interface Props {
  foods: Food[];
  loading: boolean;
  error: string | null;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function FoodList({
  foods,
  loading,
  error,
  onEdit,
  onDelete,
}: Props) {
  if (loading) return <Loader />;
  if (error)
    return <div className="text-center text-red-600 py-8">{error}</div>;
  if (!foods || foods.length === 0)
    return (
      <div className="empty-state-message text-center py-12">
        <h3 className="text-xl font-semibold">No items available</h3>
        <p className="text-gray-600 mt-2">Try adding a new food item!</p>
      </div>
    );

  return (
    <section
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      aria-live="polite"
    >
      {foods.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
          onEdit={() => onEdit(food.id)}
          onDelete={() => onDelete(food.id)}
        />
      ))}
    </section>
  );
}
