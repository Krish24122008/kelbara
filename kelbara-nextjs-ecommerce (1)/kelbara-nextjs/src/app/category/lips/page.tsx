import { getProductsByCategory } from "@/data/products";
import CategoryView from "@/components/CategoryView";

export default function LipsPage() {
  return <CategoryView title="Lips" breadcrumb="Lips" products={getProductsByCategory("Lips")} />;
}
