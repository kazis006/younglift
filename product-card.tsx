import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { ShopCard } from "@/components/shop-card"
import type { Shop } from "@/lib/types/database"

export async function FeaturedShops() {
  const supabase = await createClient()
  
  const { data: shops } = await supabase
    .from("shops")
    .select("*")
    .order("total_sales", { ascending: false })
    .limit(4)

  if (!shops || shops.length === 0) {
    return null
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Featured Artisans
            </h2>
            <p className="mt-2 text-muted-foreground">
              Meet the talented creators behind the craft
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link href="/shops">
              View All Shops
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(shops as Shop[]).map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/shops">
              View All Shops
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
