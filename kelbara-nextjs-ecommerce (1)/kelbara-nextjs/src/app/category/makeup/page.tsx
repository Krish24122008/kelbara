import { getProductsByCategory } from "@/data/products";
import CategoryView from "@/components/CategoryView";

export default function MakeupPage() {
  return <CategoryView title="Makeup" breadcrumb="Makeup" products={getProductsByCategory("Makeup")} />;
}
