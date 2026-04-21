"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/cart-store";
import Link from "next/link";
import { CheckCircle, ShoppingBag, Home } from "lucide-react";

export default function OrderSuccessPage() {
  const { clearCart } = useCartStore();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4 animate-slide-up">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} className="text-green-500" />
        </div>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-3">
          Order Placed! 🎉
        </h1>
        <p className="text-gray-500 mb-2">
          Your delicious food is being prepared. You&apos;ll receive a confirmation on your email shortly.
        </p>
        <p className="text-sm text-gray-400 mb-8">
          Estimated delivery: <span className="font-medium text-gray-700">30–45 minutes</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <Link
            href="/menu"
            className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors"
          >
            <ShoppingBag size={18} />
            Order More
          </Link>
        </div>
      </div>
    </div>
  );
}
