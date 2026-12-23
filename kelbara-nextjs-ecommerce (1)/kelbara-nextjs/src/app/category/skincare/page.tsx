import { getProductsByCategory } from "@/data/products";
import CategoryView from "@/components/CategoryView";

export default function SkincarePage() {
  return <CategoryView title="Skincare" breadcrumb="Skincare" products={getProductsByCategory("Skincare")} />;
}
