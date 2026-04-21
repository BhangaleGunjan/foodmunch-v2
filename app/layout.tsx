import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import CartDrawer from "@/components/cart/CartDrawer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "FoodMunch — Delicious Food, Delivered",
  description:
    "Order fresh, handcrafted food from FoodMunch. AI-powered recommendations, real-time delivery tracking, and seamless payments.",
  keywords: "food delivery, restaurant, online order, Nashik, FoodMunch",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${playfair.variable} font-sans bg-white text-gray-900 antialiased`}>
        <Navbar />
        <CartDrawer />
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 2500,
            style: {
              background: "#1a1a1a",
              color: "#fff",
              borderRadius: "12px",
              fontSize: "14px",
              padding: "12px 20px",
            },
          }}
        />
      </body>
    </html>
  );
}
