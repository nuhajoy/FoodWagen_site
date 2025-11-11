import FoodList from "../components/FoodList/page";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="home-page">
      <h1>Featured Meals</h1>
      <FoodList />
      {/* <Link href="/Add" className="add-food-link"></Link> */}
    </section>
  );
}
