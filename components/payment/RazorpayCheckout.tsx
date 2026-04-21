"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CartItem } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Smartphone, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

interface Props {
  amount: number;
  customerInfo: { name: string; email: string; phone: string };
  items: CartItem[];
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

export default function RazorpayCheckout({ amount, customerInfo, items }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      toast.error("Failed to load Razorpay. Please check your connection.");
      setLoading(false);
      return;
    }

    try {
      // Create order on backend
      const res = await fetch("/api/checkout/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, customerInfo, items }),
      });

      if (!res.ok) throw new Error("Failed to create order");

      const { orderId, keyId } = await res.json();

      const options = {
        key: keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount * 100, // paise
        currency: "INR",
        name: "FoodMunch",
        description: `Order of ${items.length} item(s)`,
        image: "https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/food-munch-img.png",
        order_id: orderId,
        prefill: {
          name: customerInfo.name,
          email: customerInfo.email,
          contact: customerInfo.phone,
        },
        theme: { color: "#f97316" },
        handler: function () {
          // Payment successful
          toast.success("Payment successful! 🎉");
          router.push("/order-success");
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            toast.error("Payment cancelled");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function () {
        toast.error("Payment failed. Please try again.");
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      console.error("Razorpay error:", err);
      toast.error("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
        <p className="font-semibold mb-1">💳 Razorpay supports:</p>
        <p className="text-blue-600 text-xs">UPI (GPay, PhonePe, Paytm) • Net Banking • Debit &amp; Credit Cards • Wallets</p>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2.5 bg-[#3395FF] hover:bg-[#2277DD] text-white font-semibold py-4 rounded-xl transition-colors disabled:opacity-60 shadow-lg shadow-blue-100"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Opening Razorpay…
          </>
        ) : (
          <>
            <Smartphone size={20} />
            Pay {formatPrice(amount)} via Razorpay
          </>
        )}
      </button>

      <p className="text-xs text-center text-gray-400">
        Secured by Razorpay • PCI DSS compliant • 256-bit SSL
      </p>
    </div>
  );
}
