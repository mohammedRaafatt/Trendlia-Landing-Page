import { Header } from "@/components/header"
import { PromoBanner } from "@/components/promo-banner"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCategories } from "@/components/featured-categories"
import { FeaturedProducts } from "@/components/featured-products"
import { BrandStory } from "@/components/brand-story"
import { LookbookSection } from "@/components/lookbook-section"
import { SocialProof } from "@/components/social-proof"
import { TestimonialsSection } from "@/components/testimonials-section"
import { TrustSection } from "@/components/trust-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { AboutSection } from "@/components/about-section"
import { BlogSection } from "@/components/blog-section"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <PromoBanner />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedCategories />
        <FeaturedProducts />
        <BrandStory />
        <LookbookSection />
        <SocialProof />
        <AboutSection />
        <BlogSection />
        <TestimonialsSection />
        <TrustSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
