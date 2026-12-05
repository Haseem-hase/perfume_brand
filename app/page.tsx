import { Suspense } from 'react'
import HeroSection from '@/components/HomeComponents/HeroSection'
import PopularProducts from '@/components/HomeComponents/PopularProducts'
import FeaturesSection from '@/components/HomeComponents/FeaturesSection'
import CategoryBento from '@/components/HomeComponents/CategoryBento'
import ShopByGender from '@/components/HomeComponents/ShopByGender'
import SignatureFavoritesSection from '@/components/HomeComponents/SignatureFavoritesSection'
import NoteProfileSection from '@/components/HomeComponents/NoteProfileSection'
import BestSellersSection from '@/components/HomeComponents/BestSellersSection'
import HomeSectionErrorBoundary from '@/components/HomeComponents/HomeSectionErrorBoundary'
import FAQSection from '@/components/HomeComponents/FAQSection'
import TestimonialSection from '@/components/HomeComponents/TestimonialSection'
import GallerySection from '@/components/HomeComponents/GallerySection'
import {
  getBestSellers,
  getPopularProducts,
  getSignatureFavorites,
} from '@/services/featuredPerfume.service'

async function SignatureFavoritesLoader() {
  const products = await getSignatureFavorites()
  return <SignatureFavoritesSection products={products} />
}

async function BestSellersLoader() {
  const products = await getBestSellers()
  return <BestSellersSection products={products} />
}

async function PopularProductsLoader() {
  const products = await getPopularProducts()
  return <PopularProducts products={products} />
}

function SectionFallbackMessage({
  title,
  message,
  dark = false,
}: {
  title: string
  message: string
  dark?: boolean
}) {
  return (
    <section className={dark ? 'w-full bg-[#0B0B0D] py-10 md:py-16 px-6 md:px-10 text-center' : 'px-10 text-center'}>
      <h2
        className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-4"
        style={{ color: dark ? '#FFFFFF' : '#8A9F6A' }}
      >
        {title}
      </h2>
      <p className={dark ? 'text-sm text-neutral-400' : 'text-sm text-neutral-500'}>
        {message}
      </p>
    </section>
  )
}

export default function Page() {
  return (
    <div className="flex flex-col gap-10 md:gap-16 pb-10 md:pb-16">
      <HeroSection />

      <NoteProfileSection />

      <HomeSectionErrorBoundary
        fallback={
          <SectionFallbackMessage
            title="Collector's Favorites"
            message="Unable to load signature favorites right now."
            dark
          />
        }
      >
        <Suspense
          fallback={
            <SectionFallbackMessage
              title="Collector's Favorites"
              message="Loading signature favorites..."
              dark
            />
          }
        >
          <SignatureFavoritesLoader />
        </Suspense>
      </HomeSectionErrorBoundary>

      <HomeSectionErrorBoundary
        fallback={
          <SectionFallbackMessage
            title="Best Sellers"
            message="Unable to load best sellers right now."
          />
        }
      >
        <Suspense
          fallback={
            <SectionFallbackMessage
              title="Best Sellers"
              message="Loading best sellers..."
            />
          }
        >
          <BestSellersLoader />
        </Suspense>
      </HomeSectionErrorBoundary>

      <HomeSectionErrorBoundary
        fallback={
          <SectionFallbackMessage
            title="Popular Products"
            message="Unable to load popular products right now."
          />
        }
      >
        <Suspense
          fallback={
            <SectionFallbackMessage
              title="Popular Products"
              message="Loading popular products..."
            />
          }
        >
          <PopularProductsLoader />
        </Suspense>
      </HomeSectionErrorBoundary>

      <FeaturesSection />

      <CategoryBento />

      <ShopByGender />

      <FAQSection />

      <TestimonialSection />

      <GallerySection />
    </div>
  )
}
