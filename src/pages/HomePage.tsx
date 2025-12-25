import { Layout } from '@/components/layout/Layout';
import { QuoteGenerator } from '@/components/quote/QuoteGenerator';
import { HeroSection } from '@/components/home/HeroSection';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { PricingSection } from '@/components/home/PricingSection';
import { RoadmapSection } from '@/components/home/RoadmapSection';
import { FooterSection } from '@/components/home/FooterSection';

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <QuoteGenerator />
      <ReviewsSection />
      <PricingSection />
      <RoadmapSection />
      <FooterSection />
    </Layout>
  );
}