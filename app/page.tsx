import HeroSection from '@/components/HomeComponents/HeroSection'
import TrustStrip from '@/components/HomeComponents/TrustStrip'
import PerfumeCarousel from '@/components/PerfumeCarousel/PerfumeCarousel'
import PopularProducts from '@/components/HomeComponents/PopularProducts'
import FeaturesSection from '@/components/HomeComponents/FeaturesSection'
import CategoryBento from '@/components/HomeComponents/CategoryBento'
import ShopByGender from '@/components/HomeComponents/ShopByGender'
import NoteProfileSection from '@/components/HomeComponents/NoteProfileSection'
import BestSellersSection from '@/components/HomeComponents/BestSellersSection'
import FAQSection from '@/components/HomeComponents/FAQSection'
import TestimonialSection from '@/components/HomeComponents/TestimonialSection'
import GallerySection from '@/components/HomeComponents/GallerySection'

export default function Page() {
  return (
    <>
      <HeroSection />

      <TrustStrip />

      <NoteProfileSection />

      <BestSellersSection />

      {/* Collections Section
      <section className="py-10">
        <div className="px-10 mx-auto">
          <h2 className="text-5xl font-bold tracking-tight md:text-7xl uppercase text-center">
            Our Collections
          </h2>
        </div>
      </section> */}

      <PerfumeCarousel />

      <PopularProducts />

      <FeaturesSection />

      <CategoryBento />

      <ShopByGender />

      <FAQSection />

      <TestimonialSection />

      <GallerySection />
    </>
  )
}
