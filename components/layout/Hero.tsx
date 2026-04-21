"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#fafaf8]">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-amber-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-50 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
              Now delivering in 30 minutes
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Delicious
              <br />
              <span className="text-orange-500">Food,</span>
              <br />
              Delivered Fast
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-md">
              Fresh ingredients, handcrafted meals, and an AI-powered food
              assistant to help you pick the perfect dish for your mood.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-orange-500 text-white font-semibold px-6 py-3.5 rounded-full hover:bg-orange-600 transition-all hover:gap-3 shadow-lg shadow-orange-200"
              >
                Explore Menu
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/#ai-recommender"
                className="inline-flex items-center gap-2 bg-white text-gray-800 font-semibold px-6 py-3.5 rounded-full border border-gray-200 hover:border-orange-300 hover:text-orange-500 transition-all"
              >
                ✨ AI Recommends
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              {[
                { value: "50+", label: "Menu Items" },
                { value: "4.8★", label: "Avg Rating" },
                { value: "30min", label: "Avg Delivery" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual — food card collage */}
          <div className="relative h-[480px] hidden lg:block">
            {/* Main card */}
            <div className="absolute top-8 left-16 w-64 bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80"
                alt="Butter Chicken"
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">Bestseller</span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    <Star size={12} fill="currentColor" />
                    <span className="text-xs font-medium text-gray-600">4.9</span>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">Butter Chicken</p>
                <p className="text-orange-500 font-bold">₹199</p>
              </div>
            </div>

            {/* Secondary card */}
            <div className="absolute bottom-12 right-4 w-56 bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80"
                alt="Lava Cake"
                className="w-full h-36 object-cover"
              />
              <div className="p-3">
                <p className="font-semibold text-sm text-gray-900">Choco Lava Cake</p>
                <p className="text-orange-500 font-bold text-sm">₹149</p>
              </div>
            </div>

            {/* Floating tag */}
            <div className="absolute top-44 right-12 bg-orange-500 text-white text-xs font-semibold px-3 py-2 rounded-2xl shadow-lg">
              🚀 30 min delivery
            </div>

            {/* Floating rating */}
            <div className="absolute bottom-40 left-6 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-base">🌿</div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Fresh & Organic</p>
                <p className="text-xs text-gray-400">100% natural</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
