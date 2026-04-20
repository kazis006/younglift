"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { ListingWithDetails } from "@/lib/types/database"

interface ProductCardProps {
  listing: ListingWithDetails
  showShopInfo?: boolean
  className?: string
}

export function ProductCard({ listing, showShopInfo = true, className }: ProductCardProps) {
  const thumbnailImage = listing.listing_images?.find(img => img.is_thumbnail)?.image_url 
    || listing.listing_images?.[0]?.image_url 
    || "/placeholder-product.jpg"

  return (
    <Link 
      href={`/listing/${listing.id}`}
      className={cn(
        "group block overflow-hidden rounded-lg bg-card transition-all hover:shadow-lg",
        className
      )}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={thumbnailImage}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
          onClick={(e) => {
            e.preventDefault()
            // TODO: Add to wishlist
          }}
        >
          <Heart className="h-4 w-4" />
          <span className="sr-only">Add to wishlist</span>
        </Button>
        {listing.stock_quantity === 0 && (
          <Badge variant="secondary" className="absolute left-2 top-2">
            Sold Out
          </Badge>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {listing.title}
        </h3>
        
        {showShopInfo && listing.shop && (
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{listing.shop.shop_name}</span>
            {listing.shop.identity_verified && (
              <Badge variant="outline" className="text-xs px-1.5 py-0 h-5">
                Verified
              </Badge>
            )}
          </div>
        )}
        
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">
            ${Number(listing.price).toFixed(2)}
          </span>
          
          {listing.shop && listing.shop.review_count > 0 && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{Number(listing.shop.average_rating).toFixed(1)}</span>
              <span>({listing.shop.review_count})</span>
            </div>
          )}
        </div>
        
        {listing.ships_internationally && (
          <p className="mt-1 text-xs text-muted-foreground">
            Ships internationally
          </p>
        )}
      </div>
    </Link>
  )
}
