import { Suspense } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/home/hero"
import { FeaturedCategories } from "@/components/home/featured-categories"
import { FeaturedListings } from "@/components/home/featured-listings"
import { FeaturedShops } from "@/components/home/featured-shops"
import { SellerCTA } from "@/components/home/seller-cta"
import { Skeleton } from "@/components/ui/skeleton"

function CategoriesSkeleton() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      </div>
    </section>
  )
}

function ListingsSkeleton() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ShopsSkeleton() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <Skeleton className="h-8 w-48 mb-8" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-64 rounded-xl" />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Suspense fallback={<CategoriesSkeleton />}>
          <FeaturedCategories />
        </Suspense>
        <Suspense fallback={<ListingsSkeleton />}>
          <FeaturedListings />
        </Suspense>
        <Suspense fallback={<ShopsSkeleton />}>
          <FeaturedShops />
        </Suspense>
        <SellerCTA />
      </main>
      <Footer />
    </div>
  )
}
