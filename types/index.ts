export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  tags: Tag[];
  rating: number;
  isVeg: boolean;
  isBestseller?: boolean;
  isSpicy?: boolean;
}

export type Category =
  | "nonVeg"
  | "veg"
  | "soup"
  | "seaFood"
  | "mainCourse"
  | "noodles"
  | "salad"
  | "dessert";

export type Tag = "Bestseller" | "Spicy" | "New" | "Healthy" | "Chef's Special";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: "stripe" | "razorpay";
  paymentStatus: "pending" | "paid" | "failed";
  createdAt: Date;
  customerName?: string;
  customerEmail?: string;
}

export interface PaymentIntent {
  clientSecret: string;
  amount: number;
  currency: string;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
}

export interface AIRecommendation {
  items: MenuItem[];
  message: string;
}
