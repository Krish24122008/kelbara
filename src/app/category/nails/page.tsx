import { getProductsByCategory } from "@/data/products";
import CategoryView from "@/components/CategoryView";

export default function NailsPage() {
  return <CategoryView title="Nails" breadcrumb="Nails" products={getProductsByCategory("Nails")} />;
}
