import HeroSection from '@/components/HeroSection'
import PerfumeCarousel from '@/components/PerfumeCarousel/PerfumeCarousel'
import PopularProducts from '@/components/PopularProducts'
import FeaturesSection from '@/components/FeaturesSection'
import CategoryBento from '@/components/CategoryBento'
import NoteProfileSection from '@/components/NoteProfileSection'
import FAQSection from '@/components/FAQSection'
import TestimonialSection from '@/components/TestimonialSection'
import GallerySection from '@/components/GallerySection'

export default function Page() {
  return (
    <>
      <HeroSection />

      <NoteProfileSection />

      {/* Collections Section */}
      <section className="py-10">
        <div className="px-10 mx-auto">
          <h2 className="text-4xl md:text-4xl uppercase text-center">
            Our Collections
          </h2>
        </div>
      </section>

      <PerfumeCarousel />

      <PopularProducts />

      <FeaturesSection />

      <CategoryBento />

      <FAQSection />

      <TestimonialSection />

      <GallerySection />
    </>
  )
}