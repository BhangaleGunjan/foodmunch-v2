import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPriceUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount / 100);
}

// Razorpay amounts are in paise (1 INR = 100 paise)
export function toPaise(amount: number): number {
  return Math.round(amount * 100);
}

// Stripe amounts are in cents
export function toCents(amount: number): number {
  // Approximate INR to USD: 1 USD ≈ 83 INR
  const usd = amount / 83;
  return Math.round(usd * 100);
}
