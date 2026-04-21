"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag, CreditCard, Smartphone } from "lucide-react";
import Link from "next/link";
import StripeCheckout from "@/components/payment/StripeCheckout";
import RazorpayCheckout from "@/components/payment/RazorpayCheckout";
import Image from "next/image";

type PaymentMethod = "razorpay" | "stripe" | null;

export default function CheckoutPage() {
  const { items, totalAmount } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const total = totalAmount();
  const deliveryFee = total > 299 ? 0 : 40;
  const taxes = Math.round(total * 0.05);
  const grandTotal = total + deliveryFee + taxes;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some delicious items to get started</p>
          <Link
            href="/menu"
            className="bg-orange-500 text-white px-6 py-3 rounded-full font-medium hover:bg-orange-600 transition-colors"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  const customerInfo = { name: customerName, email: customerEmail, phone: customerPhone };
  const isFormValid = customerName.trim() && customerEmail.trim() && customerPhone.trim();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Form + Payment */}
          <div className="lg:col-span-3 space-y-6">
            {/* Customer Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-lg mb-4">Delivery Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Gunjan Bhangale"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email Address</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-semibold text-lg mb-4">Payment Method</h2>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => setPaymentMethod("razorpay")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === "razorpay"
                      ? "border-orange-500 bg-orange-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Smartphone size={24} className={paymentMethod === "razorpay" ? "text-orange-500" : "text-gray-400"} />
                  <span className="text-sm font-medium">Razorpay</span>
                  <span className="text-xs text-gray-400">UPI • Cards • NetBanking</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("stripe")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    paymentMethod === "stripe"
                      ? "border-orange-500 bg-orange-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <CreditCard size={24} className={paymentMethod === "stripe" ? "text-orange-500" : "text-gray-400"} />
                  <span className="text-sm font-medium">Stripe</span>
                  <span className="text-xs text-gray-400">International Cards</span>
                </button>
              </div>

              {!isFormValid && paymentMethod && (
                <p className="text-sm text-amber-600 bg-amber-50 rounded-lg p-3 mb-4">
                  Please fill in all delivery details above before proceeding.
                </p>
              )}

              {paymentMethod === "razorpay" && isFormValid && (
                <RazorpayCheckout
                  amount={grandTotal}
                  customerInfo={customerInfo}
                  items={items}
                />
              )}

              {paymentMethod === "stripe" && isFormValid && (
                <StripeCheckout
                  amount={grandTotal}
                  customerInfo={customerInfo}
                  items={items}
                />
              )}

              {!paymentMethod && (
                <p className="text-sm text-gray-400 text-center py-4">
                  Select a payment method to continue
                </p>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
                {items.map(({ item, quantity }) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">× {quantity}</p>
                    </div>
                    <p className="text-sm font-semibold">{formatPrice(item.price * quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text-green-600 font-medium" : ""}>
                    {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Taxes (5%)</span>
                  <span>{formatPrice(taxes)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-orange-500">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-gray-400 mt-3 text-center">
                  Add {formatPrice(299 - total)} more for free delivery
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
