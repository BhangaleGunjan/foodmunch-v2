import Link from "next/link";
import Image from "next/image";

export default function DeliverySection() {
  return (
    <section className="py-20 bg-white" id="delivery">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-orange-500 text-sm font-semibold tracking-widest uppercase mb-3">
              Hassle-free
            </p>
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-5">
              Delivery &amp; Payment
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Enjoy hassle-free payment with a plentitude of options — UPI, Net Banking,
              cards, and international payments via Stripe. Get live tracking and watch
              your food arrive in real time. Plus, get a 5% discount every time you pay
              online.
            </p>

            {/* Payment logos */}
            <div className="flex flex-wrap gap-3 mb-8">
              {["UPI", "Visa", "Mastercard", "PayPal", "Amex"].map((p) => (
                <span
                  key={p}
                  className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-lg"
                >
                  {p}
                </span>
              ))}
            </div>

            <Link
              href="/checkout"
              className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-full hover:bg-orange-600 transition-colors shadow-lg shadow-orange-100"
            >
              Order Now
            </Link>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <Image
                src="https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/delivery-payment-section-img.png"
                alt="Delivery"
                width={420}
                height={340}
                className="rounded-3xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-lg">✅</div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Order Confirmed!</p>
                  <p className="text-xs text-gray-400">ETA: 28 minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
