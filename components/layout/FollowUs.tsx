import { Instagram, Twitter, Facebook } from "lucide-react";

const socials = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com",
    color: "hover:bg-pink-50 hover:text-pink-500 hover:border-pink-200",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    href: "https://www.twitter.com",
    color: "hover:bg-sky-50 hover:text-sky-500 hover:border-sky-200",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com",
    color: "hover:bg-blue-50 hover:text-blue-500 hover:border-blue-200",
  },
];

export default function FollowUs() {
  return (
    <section className="py-20 bg-[#fafaf8]" id="follow-us">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-orange-500 text-sm font-semibold tracking-widest uppercase mb-3">
          Stay Connected
        </p>
        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
          Follow Us
        </h2>
        <p className="text-gray-400 mb-10">
          Get daily specials, behind-the-scenes content, and exclusive offers.
        </p>

        <div className="flex justify-center gap-4">
          {socials.map(({ icon: Icon, label, href, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center gap-2 w-28 py-5 rounded-2xl border border-gray-200 text-gray-500 transition-all duration-200 bg-white ${color}`}
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
