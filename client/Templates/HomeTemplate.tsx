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

interface Product {
  id: string;
  name: string;
  price: number;
  hoverURL: string;
  imgURL: string;
  colors: string[];
  tag?: string; // Make optional since it might come from tagId
  tagId?: string | null; // Add tagId since that's what Prisma returns
  size?: string[]; // Make optional if not always present
  createdAt: string;
  updatedAt: string;
}

interface HomeTemplateProps {
  products?: Product[];
  error?: any;
}

export default function HomeTemplate({
  products = [],
  error,
}: HomeTemplateProps) {
  if (error) {
    console.error("Error in HomeTemplate:", error);
  }

  // Add a helper to get the tag value safely
  const getProductTag = (product: Product) => {
    // If product has tag, use it; otherwise use tagId or default to 'new'
    return product.tag || (product.tagId ? "hot" : "new");
  };

  // Filter products - use the helper function
  const hotProducts = products.filter(
    (p) => getProductTag(p).toLowerCase() === "hot"
  );
  const newProducts = products.filter(
    (p) => getProductTag(p).toLowerCase() === "new"
  );

  // Add tag to each product for BestSellersSection
  const allProducts = [...hotProducts, ...newProducts].map((product) => ({
    ...product,
    tag: getProductTag(product),
  }));

  return (
    <main className="min-h-screen bg-white mt-25">
      <HeroSlider />
      <CategoriesSection />
      <BestSellersSection products={allProducts} />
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
