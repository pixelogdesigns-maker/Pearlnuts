import BestSellers from "@/components/home/BestSellers";
import CategoryCards from "@/components/home/CategoryCards";
import ComboSection from "@/components/home/ComboSection";
import FssaiBadge from "@/components/home/FssaiBadge";
import Hero from "@/components/home/Hero";
import LuckyDrawSection from "@/components/home/LuckyDrawSection";
import PromoBanner from "@/components/home/PromoBanner";
import Testimonials from "@/components/home/Testimonials";
import VideoSection from "@/components/home/VideoSection";
import WhyChoose from "@/components/home/WhyChoose";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function HomePage() {
  usePageTitle();
  return (
    <>
      <Hero />
      <CategoryCards />
      <BestSellers />
      <PromoBanner />
      <ComboSection />
      <VideoSection />
      <WhyChoose />
      <FssaiBadge />
      <LuckyDrawSection />
      <Testimonials />
    </>
  );
}
