import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <Image
              src="https://d1tgh8fmlzexmh.cloudfront.net/ccbp-responsive-website/food-munch-logo-light.png"
              alt="FoodMunch"
              width={140}
              height={40}
              className="h-9 w-auto mb-4"
            />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Fresh, handcrafted food delivered to your door. Eat smart, eat happy.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/#why-choose-us", label: "Why Choose Us" },
                { href: "/menu", label: "Explore Menu" },
                { href: "/#delivery", label: "Delivery & Payment" },
                { href: "/checkout", label: "Order Now" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-orange-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="mailto:orderfood@foodmunch.com" className="hover:text-orange-400 transition-colors">
                  orderfood@foodmunch.com
                </a>
              </li>
              <li>105, Near Khandbahale Hostel,</li>
              <li>Mahiravani, Nashik, Maharashtra</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} FoodMunch. All rights reserved.</p>
          <p>Payments secured by Razorpay &amp; Stripe</p>
        </div>
      </div>
    </footer>
  );
}
