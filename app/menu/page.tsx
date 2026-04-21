import { menuItems, categories } from "@/lib/menu-data";
import { Category } from "@/types";
import MenuItemCard from "@/components/menu/MenuItemCard";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";

interface Props {
  searchParams: { category?: string };
}

export default function MenuPage({ searchParams }: Props) {
  const categoryId = searchParams.category as Category | undefined;

  const categoryInfo = categoryId
    ? categories.find((c) => c.id === categoryId)
    : null;

  if (categoryId && !categoryInfo) notFound();

  const filtered = categoryId
    ? menuItems.filter((item) => item.category === categoryId)
    : menuItems;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-500 transition-colors mb-4"
          >
            <ChevronLeft size={16} />
            Back to Home
          </Link>
          <h1 className="font-display text-3xl font-bold text-gray-900">
            {categoryInfo ? (
              <>
                {categoryInfo.emoji} {categoryInfo.label}
              </>
            ) : (
              "Full Menu"
            )}
          </h1>
          <p className="text-gray-500 mt-1">{filtered.length} items available</p>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          <Link
            href="/menu"
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !categoryId
                ? "bg-orange-500 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.id}`}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                categoryId === cat.id
                  ? "bg-orange-500 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300"
              }`}
            >
              {cat.emoji} {cat.label}
            </Link>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div key={item.id} className="menu-card animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
              <MenuItemCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
