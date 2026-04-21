"use client";

import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { CartItem } from "@/types";
import { formatPrice, formatPriceUSD } from "@/lib/utils";
import { CreditCard, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

interface Props {
  amount: number;
  customerInfo: { name: string; email: string; phone: string };
  items: CartItem[];
}

function StripeForm({ amount }: { amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!stripe || !elements) return;
    setLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/order-success`,
      },
      redirect: "if_required",
    });

    if (error) {
      toast.error(error.message || "Payment failed. Please try again.");
      setLoading(false);
    } else {
      toast.success("Payment successful! 🎉");
      router.push("/order-success");
    }
  };

  return (
    <div className="space-y-4">
      <PaymentElement
        options={{
          layout: "tabs",
          fields: { billingDetails: { email: "never" } },
        }}
      />
      <button
        onClick={handleSubmit}
        disabled={loading || !stripe}
        className="w-full flex items-center justify-center gap-2.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 rounded-xl transition-colors disabled:opacity-60 shadow-lg"
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Processing…
          </>
        ) : (
          <>
            <CreditCard size={20} />
            Pay {formatPrice(amount)} via Stripe
          </>
        )}
      </button>
      <p className="text-xs text-center text-gray-400">
        Powered by Stripe • PCI DSS Level 1 • 256-bit encryption
      </p>
    </div>
  );
}

export default function StripeCheckout({ amount, customerInfo, items }: Props) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNote, setShowNote] = useState(false);

  useEffect(() => {
    const createIntent = async () => {
      try {
        const res = await fetch("/api/checkout/stripe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, customerInfo, items }),
        });

        if (!res.ok) throw new Error("Failed to initialize payment");

        const { clientSecret } = await res.json();
        setClientSecret(clientSecret);
      } catch (err) {
        console.error("Stripe init error:", err);
        setError("Failed to load payment form. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    createIntent();
  }, [amount, customerInfo, items]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 gap-3 text-gray-400">
        <Loader2 size={20} className="animate-spin" />
        <span className="text-sm">Initializing secure payment…</span>
      </div>
    );
  }

  if (error || !clientSecret) {
    return (
      <div className="bg-red-50 text-red-600 rounded-xl p-4 text-sm text-center">
        {error || "Could not load payment form."}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Currency note */}
      <button
        onClick={() => setShowNote(!showNote)}
        className="w-full flex items-center justify-between bg-amber-50 rounded-xl px-4 py-3 text-left"
      >
        <p className="text-sm text-amber-700 font-medium">
          💡 International payment — charged in USD
        </p>
        {showNote ? <ChevronUp size={16} className="text-amber-600" /> : <ChevronDown size={16} className="text-amber-600" />}
      </button>
      {showNote && (
        <div className="bg-amber-50 rounded-xl px-4 pb-3 text-xs text-amber-600 -mt-2">
          Stripe processes in USD. {formatPrice(amount)} ≈ {formatPriceUSD(amount * 83)} will be
          charged at current exchange rates. For INR payments, use Razorpay instead.
        </div>
      )}

      <Elements
        stripe={stripePromise}
        options={{
          clientSecret,
          appearance: {
            theme: "stripe",
            variables: {
              colorPrimary: "#f97316",
              borderRadius: "12px",
              fontFamily: "DM Sans, sans-serif",
            },
          },
        }}
      >
        <StripeForm amount={amount} />
      </Elements>
    </div>
  );
}
