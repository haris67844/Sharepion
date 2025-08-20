import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { Category } from "@shared/schema";

const categoryIcons: Record<string, string> = {
  "Mechanics": "🔧",
  "Clothes Buyers": "👕", 
  "Home Repair": "🏠",
  "Logistics": "📦",
};

export default function CategoryGrid() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 text-center animate-pulse">
              <div className="w-12 h-12 bg-gray-200 rounded mb-4 mx-auto"></div>
              <div className="h-5 bg-gray-200 rounded mb-2"></div>
              <div className="h-6 bg-gray-200 rounded mb-1"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!categories?.length) {
    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Popular Categories</h2>
        <div className="text-center py-12">
          <p className="text-gray-500">No categories available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Popular Categories</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link 
            key={category.id} 
            href={`/category/${category.id}`}
            className="bg-white rounded-xl p-6 text-center cursor-pointer glow-effect hover:transform hover:scale-105 transition-all duration-200 block"
          >
            <div className="text-4xl mb-4">
              {categoryIcons[category.name] || "📁"}
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
            <div className="text-sharepion-primary font-bold text-lg">
              {category.visitPercentage ? `${category.visitPercentage}%` : "0%"}
            </div>
            <div className="text-gray-600 text-sm mt-1">Visit Rate</div>
            <div className="mt-3 text-sm text-gray-500">
              {category.providerCount || 0} providers
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
