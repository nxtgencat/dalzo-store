import { Hero } from '@/features/home/components/Hero'
import { CategoryRail } from '@/features/catalog/components/CategoryRail'
import { FreshRail } from '@/features/home/components/FreshRail'
import { OfferPair, ShopByNeed } from '@/features/home/components/OfferPair'
import { BasketBuilders } from '@/features/home/components/BasketBuilders'
import { Bestsellers, DealsStrip } from '@/features/home/components/Bestsellers'
import { CookTonight } from '@/features/home/components/CookTonight'
import { TrustStrip } from '@/features/home/components/TrustStrip'
import { BrandMarquee } from '@/features/home/components/BrandMarquee'
import { HomeFaq } from '@/features/home/components/HomeFaq'
import { SectionHeading } from '@/ui/Sticker'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

export function HomePage() {
  return (
    <>
      <Hero />
      <section className="container-haat pb-4 md:pb-8" aria-labelledby="categories-heading">
        <SectionHeading
          id="categories-heading"
          title="The whole shop"
          action={
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-leaf-700 hover:text-leaf-900"
            >
              All 12
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          }
        />
        <CategoryRail limit={12} />
      </section>
      <FreshRail />
      <OfferPair />
      <ShopByNeed />
      <BasketBuilders />
      <Bestsellers />
      <CookTonight />
      <DealsStrip />
      <TrustStrip />
      <BrandMarquee />
      <HomeFaq />
    </>
  )
}
