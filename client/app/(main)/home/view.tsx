"use client";
import HeroSlider from "@/Sections/HomePage/HeroSlider";
import CategoriesSection from "@/Sections/HomePage/CategoriesSection";
import BestSellersSection from "@/Sections/HomePage/BestSellersSection";
import FeaturedCollection from "@/Sections/HomePage/FeaturedCollection";
import LookbookSection from "@/Sections/HomePage/LookbookSection";
import ScrollingTextSection from "@/Sections/HomePage/ScrollingTextSection";
import CollectionTabsSection from "@/Sections/HomePage/CollectionTabsSection";
import PressLogosSection from "@/Sections/HomePage/PressLogosSection";
import CoastalEditionSection from "@/Sections/HomePage/CoastalEditionSection";
import MinimogStoreSection from "@/Sections/HomePage/MinimogStoreSection";
import ComparisonSection from "@/Sections/HomePage/ComparisonSection";
import TestimonialsSection from "@/Sections/HomePage/TestimonialsSection";
import InstagramSection from "@/Sections/HomePage/InstagramSection";
import FeaturesSection from "@/Sections/HomePage/FeaturesSection";
import NewsletterSection from "@/Sections/HomePage/NewsletterSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white mt-25">
      <HeroSlider />
      <CategoriesSection />
      <BestSellersSection />
      <FeaturedCollection />
      <LookbookSection />
      <ScrollingTextSection />
      <CollectionTabsSection />
      <PressLogosSection />
      <CoastalEditionSection />
      <MinimogStoreSection />
      <ComparisonSection />
      <TestimonialsSection />
      <InstagramSection />
      <FeaturesSection />
      <NewsletterSection />
    </main>
  );
}
