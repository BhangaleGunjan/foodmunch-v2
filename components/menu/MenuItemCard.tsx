"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus, Star, Flame } from "lucide-react";
import { MenuItem } from "@/types";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

interface Props {
  item: MenuItem;
}

const tagColors: Record<string, string> = {
  Bestseller: "bg-amber-100 text-amber-700",
  Spicy: "bg-red-100 text-red-600",
  New: "bg-blue-100 text-blue-600",
  Healthy: "bg-green-100 text-green-600",
  "Chef's Special": "bg-purple-100 text-purple-600",
};

export default function MenuItemCard({ item }: Props) {
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    toast.success(`${item.name} added to cart 🛒`);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Veg/Non-veg indicator */}
        <div className="absolute top-3 left-3">
          <div
            className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
              item.isVeg
                ? "border-green-600 bg-white"
                : "border-red-600 bg-white"
            }`}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                item.isVeg ? "bg-green-600" : "bg-red-600"
              }`}
            />
          </div>
        </div>
        {/* Bestseller badge */}
        {item.isBestseller && (
          <div className="absolute top-3 right-3 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">
            ⭐ Best
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Tags */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${tagColors[tag] || "bg-gray-100 text-gray-600"}`}
              >
                {tag === "Spicy" && <Flame size={10} className="inline mr-0.5" />}
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="font-semibold text-gray-900 mb-1 leading-snug">{item.name}</h3>
        <p className="text-gray-400 text-xs leading-relaxed mb-3 flex-1 line-clamp-2">
          {item.description}
        </p>

        {/* Price + Add button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-gray-900 text-lg">{formatPrice(item.price)}</p>
            <div className="flex items-center gap-1 text-amber-400">
              <Star size={11} fill="currentColor" />
              <span className="text-xs text-gray-500">{item.rating}</span>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              added
                ? "bg-green-500 text-white scale-95"
                : "bg-orange-500 text-white hover:bg-orange-600 hover:scale-105"
            } shadow-md shadow-orange-100`}
          >
            <Plus size={16} />
            {added ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
