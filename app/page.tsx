import HeroSection from '@/components/HomeComponents/HeroSection'
import PopularProducts from '@/components/HomeComponents/PopularProducts'
import FeaturesSection from '@/components/HomeComponents/FeaturesSection'
import CategoryBento from '@/components/HomeComponents/CategoryBento'
import ShopByGender from '@/components/HomeComponents/ShopByGender'
import SignatureFavoritesSection from '@/components/HomeComponents/SignatureFavoritesSection'
import NoteProfileSection from '@/components/HomeComponents/NoteProfileSection'
import BestSellersSection from '@/components/HomeComponents/BestSellersSection'
import FAQSection from '@/components/HomeComponents/FAQSection'
import TestimonialSection from '@/components/HomeComponents/TestimonialSection'
import GallerySection from '@/components/HomeComponents/GallerySection'

export default function Page() {
  return (
    <div className="flex flex-col gap-10 md:gap-16 pb-10 md:pb-16">
      <HeroSection />

      <NoteProfileSection />

      <SignatureFavoritesSection />

      <BestSellersSection />

      <PopularProducts />

      <FeaturesSection />

      <CategoryBento />

      <ShopByGender />

      <FAQSection />

      <TestimonialSection />

      <GallerySection />
    </div>
  )
}
