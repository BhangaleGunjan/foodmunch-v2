import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/menu-data";

const categoryImages: Record<string, string> = {
  nonVeg: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",
  veg: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80",
  soup: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
  seaFood: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80",
  mainCourse: "https://images.unsplash.com/photo-1563379091339-03246963d20e?w=400&q=80",
  noodles: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
  salad: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80",
  dessert: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80",
};

export default function ExploreMenu() {
  return (
    <section className="py-20 bg-[#fafaf8]" id="explore-menu">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-orange-500 text-sm font-semibold tracking-widest uppercase mb-3">
              What&apos;s Cooking
            </p>
            <h2 className="font-display text-4xl font-bold text-gray-900">
              Explore Our Menu
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden md:flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-orange-500 transition-colors"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.id}`}
              className="group relative overflow-hidden rounded-2xl aspect-square bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <Image
                src={categoryImages[cat.id]}
                alt={cat.label}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-2xl mb-1">{cat.emoji}</p>
                <p className="text-white font-semibold text-sm leading-tight">{cat.label}</p>
                <div className="flex items-center gap-1 mt-1 text-orange-300 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  View All <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-500"
          >
            View Full Menu <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
