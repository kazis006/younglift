import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { ProductCard } from "@/components/product-card"
import type { ListingWithDetails } from "@/lib/types/database"

export async function FeaturedListings() {
  const supabase = await createClient()
  
  const { data: listings } = await supabase
    .from("listings")
    .select(`
      *,
      shop:shops(*),
      listing_images(*)
    `)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(8)

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Fresh Finds
            </h2>
            <p className="mt-2 text-muted-foreground">
              Discover the latest creations from our talented artists
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link href="/browse">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        {listings && listings.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(listings as ListingWithDetails[]).map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No listings yet. Be the first to sell!</p>
            <Button asChild className="mt-4">
              <Link href="/sell">Start Selling</Link>
            </Button>
          </div>
        )}
        
        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/browse">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
