import Image from "next/image"
import Link from "next/link"
import { Star, MapPin, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Shop } from "@/lib/types/database"

interface ShopCardProps {
  shop: Shop
  className?: string
}

export function ShopCard({ shop, className }: ShopCardProps) {
  return (
    <Link
      href={`/shop/${shop.slug}`}
      className={cn(
        "group block overflow-hidden rounded-xl bg-card transition-all hover:shadow-lg",
        className
      )}
    >
      <div className="relative h-24 w-full bg-muted">
        {shop.cover_image_url ? (
          <Image
            src={shop.cover_image_url}
            alt={`${shop.shop_name} cover`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-r from-primary/20 to-primary/10" />
        )}
      </div>
      
      <div className="relative px-4 pb-4">
        <div className="relative -mt-8 mb-3 h-16 w-16 overflow-hidden rounded-full border-4 border-card bg-muted">
          {shop.profile_photo_url ? (
            <Image
              src={shop.profile_photo_url}
              alt={shop.shop_name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-primary/10 text-xl font-bold text-primary">
              {shop.shop_name.charAt(0)}
            </div>
          )}
        </div>
        
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-1.5 font-semibold text-foreground group-hover:text-primary transition-colors">
              {shop.shop_name}
              {shop.identity_verified && (
                <CheckCircle2 className="h-4 w-4 text-primary" />
              )}
            </h3>
            
            {shop.location && (
              <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {shop.location}
              </p>
            )}
          </div>
          
          {shop.review_count > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{Number(shop.average_rating).toFixed(1)}</span>
            </div>
          )}
        </div>
        
        {shop.description && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {shop.description}
          </p>
        )}
        
        <div className="mt-3 flex flex-wrap gap-2">
          {shop.primary_category && (
            <Badge variant="secondary" className="text-xs">
              {shop.primary_category}
            </Badge>
          )}
          {shop.total_sales > 0 && (
            <Badge variant="outline" className="text-xs">
              {shop.total_sales} sales
            </Badge>
          )}
        </div>
      </div>
    </Link>
  )
}
