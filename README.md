# 🍔 FoodMunch v2

A modern food ordering web app built with **Next.js 14**, **Groq AI**, **Razorpay**, and **Stripe**.

## ✨ What's New in v2

| Feature | Old (v1) | New (v2) |
|---|---|---|
| Stack | Plain HTML/CSS/JS | Next.js 14 + TypeScript |
| Styling | Bootstrap 4 + 5 (conflicting) | Tailwind CSS (clean) |
| Cart | Single item, localStorage bug | Multi-item Zustand store, persisted |
| Menu data | Seafood/Noodles/Salads broken (copy-paste) | All 48 items fully complete |
| Payments | None | Razorpay + Stripe |
| AI | None | Groq llama-3.1-8b chat assistant |
| Design | Outdated Bootstrap | Clean, minimal, Swiggy-like |
| Personal data | Your email/Instagram hardcoded | Removed |

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.local.example .env.local
```

Then fill in `.env.local` with your API keys (see below).

### 3. Run the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔑 API Keys Setup

### Groq (AI Recommender)
1. Go to [console.groq.com](https://console.groq.com)
2. Create a free account
3. Generate an API key
4. Add to `.env.local`:
   ```
   GROQ_API_KEY=gsk_...
   ```

### Razorpay (India payments — UPI, Cards, NetBanking)
1. Go to [dashboard.razorpay.com](https://dashboard.razorpay.com)
2. Sign up and complete KYC
3. Go to Settings → API Keys → Generate Test Key
4. Add to `.env.local`:
   ```
   RAZORPAY_KEY_ID=rzp_test_...
   RAZORPAY_KEY_SECRET=...
   NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_...
   ```
5. For webhooks (optional for production):
   - Dashboard → Webhooks → Add webhook URL: `https://yourdomain.com/api/webhooks/razorpay`
   - Select events: `payment.captured`, `payment.failed`

### Stripe (International payments)
1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Sign up
3. Get your test keys from Developers → API keys
4. Add to `.env.local`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
5. For webhooks (optional for production):
   - Install Stripe CLI: `brew install stripe/stripe-cli/stripe`
   - Run: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
   - Copy the webhook secret to `.env.local`:
     ```
     STRIPE_WEBHOOK_SECRET=whsec_...
     ```

---

## 🗂 Project Structure

```
foodmunch-v2/
├── app/
│   ├── layout.tsx              # Root layout (Navbar, CartDrawer, fonts)
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   ├── menu/page.tsx           # Menu page with category filter
│   ├── checkout/page.tsx       # Checkout with Razorpay + Stripe
│   ├── order-success/page.tsx  # Post-payment success page
│   └── api/
│       ├── ai-recommend/       # Groq AI endpoint
│       ├── checkout/
│       │   ├── razorpay/       # Create Razorpay order
│       │   └── stripe/         # Create Stripe payment intent
│       └── webhooks/
│           ├── razorpay/       # Razorpay webhook handler
│           └── stripe/         # Stripe webhook handler
├── components/
│   ├── layout/                 # Navbar, Hero, Footer, sections
│   ├── menu/                   # ExploreMenu, MenuItemCard
│   ├── cart/                   # CartDrawer
│   ├── ai/                     # AIRecommender chat widget
│   └── payment/                # StripeCheckout, RazorpayCheckout
├── lib/
│   ├── menu-data.ts            # All 48 menu items + categories
│   ├── cart-store.ts           # Zustand cart store (persisted)
│   └── utils.ts                # formatPrice, toPaise, toCents
└── types/
    └── index.ts                # TypeScript types
```

---

## 💳 Payment Flow

### Razorpay
```
User fills form → clicks "Pay via Razorpay"
→ Backend creates order (POST /api/checkout/razorpay)
→ Razorpay checkout modal opens
→ User pays (UPI/Card/NetBanking)
→ handler() fires → redirect to /order-success
→ Webhook fires at /api/webhooks/razorpay (for DB updates)
```

### Stripe
```
User fills form → selects Stripe
→ Backend creates PaymentIntent (POST /api/checkout/stripe)
→ Stripe Elements form renders
→ User enters card details
→ stripe.confirmPayment() → redirect to /order-success
→ Webhook fires at /api/webhooks/stripe (for DB updates)
```

---

## 🧠 AI Recommender

The chat widget sends messages to `/api/ai-recommend` which calls Groq's `llama-3.1-8b-instant` model. The model receives the full menu as context and returns a JSON response with a message and item IDs to recommend. The frontend resolves those IDs to full menu items and renders them with "Add to Cart" buttons.

**Example prompts that work well:**
- "Something spicy and non-veg under ₹200"
- "I want a light vegetarian lunch"
- "What's your best dessert?"
- "I'm feeling like soup today"

---

## 🚢 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add all env vars in the Vercel dashboard under Project → Settings → Environment Variables.

For Razorpay webhooks in production, set webhook URL to:
`https://your-domain.vercel.app/api/webhooks/razorpay`

For Stripe webhooks:
`https://your-domain.vercel.app/api/webhooks/stripe`

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: DM Sans + Playfair Display (Google Fonts)
- **State**: Zustand (with localStorage persistence)
- **AI**: Groq SDK (`llama-3.1-8b-instant`)
- **Payments**: Razorpay + Stripe
- **Notifications**: react-hot-toast
- **Icons**: lucide-react

---

## 📝 Next Steps (Production Checklist)

- [ ] Add a database (Supabase / PlanetScale / MongoDB) to store orders
- [ ] Send order confirmation emails (Resend / SendGrid)
- [ ] Add user authentication (NextAuth.js)
- [ ] Build an admin dashboard to manage orders
- [ ] Add real-time order tracking
- [ ] Switch Razorpay/Stripe to live keys
- [ ] Set up proper webhook handlers (save orders to DB)
