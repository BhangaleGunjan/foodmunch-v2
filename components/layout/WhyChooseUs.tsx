import { Truck, Leaf, Tag } from "lucide-react";

const reasons = [
  {
    icon: Truck,
    title: "Lightning Fast Delivery",
    description:
      "Every order is carefully packed and dispatched within minutes. Live tracking lets you follow your food all the way to your door.",
    color: "bg-blue-50 text-blue-500",
  },
  {
    icon: Leaf,
    title: "Fresh & Organic",
    description:
      "We source ingredients directly from partner farms so you always get tree-to-plate freshness — no chemicals, no shortcuts.",
    color: "bg-green-50 text-green-500",
  },
  {
    icon: Tag,
    title: "Best Value",
    description:
      "Food coupons & offers up to 50% off plus exclusive promo codes. Pay online and save an extra 5% on every order.",
    color: "bg-orange-50 text-orange-500",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm font-semibold tracking-widest uppercase mb-3">
            Our Promise
          </p>
          <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
            Why Choose FoodMunch?
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            We use both original recipes and classic versions of famous dishes — crafted
            with love, delivered with care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group p-8 rounded-3xl border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300 bg-white"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${reason.color} group-hover:scale-110 transition-transform`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
