import Hero from "@/components/layout/Hero";
import WhyChooseUs from "@/components/layout/WhyChooseUs";
import ExploreMenu from "@/components/menu/ExploreMenu";
import AIRecommender from "@/components/ai/AIRecommender";
import DeliverySection from "@/components/layout/DeliverySection";
import FollowUs from "@/components/layout/FollowUs";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <ExploreMenu />
      <AIRecommender />
      <DeliverySection />
      <FollowUs />
      <Footer />
    </main>
  );
}
