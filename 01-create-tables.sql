export type UserRole = 'buyer' | 'seller' | 'admin'

export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  display_order: number
  created_at: string
}

export type ApplicationStatus = 'pending' | 'approved' | 'rejected'

export interface SellerApplication {
  id: string
  user_id: string
  shop_name: string
  shop_description: string | null
  legal_name: string
  location: string | null
  primary_category: string | null
  profile_photo_url: string | null
  status: ApplicationStatus
  rejection_reason: string | null
  reviewed_by: string | null
  reviewed_at: string | null
  created_at: string
  updated_at: string
}

export interface Shop {
  id: string
  user_id: string
  shop_name: string
  slug: string
  description: string | null
  cover_image_url: string | null
  profile_photo_url: string | null
  location: string | null
  primary_category: string | null
  stripe_account_id: string | null
  stripe_onboarding_complete: boolean
  identity_verified: boolean
  total_sales: number
  average_rating: number
  review_count: number
  response_rate: number
  avg_response_time_hours: number
  created_at: string
  updated_at: string
}

export type ListingStatus = 'active' | 'draft' | 'sold_out'

export interface Listing {
  id: string
  shop_id: string
  title: string
  description: string | null
  price: number
  category_id: string | null
  stock_quantity: number
  status: ListingStatus
  ships_internationally: boolean
  estimated_delivery_days: number
  created_at: string
  updated_at: string
}

export interface ListingImage {
  id: string
  listing_id: string
  image_url: string
  display_order: number
  is_thumbnail: boolean
  created_at: string
}

export interface ListingWithImages extends Listing {
  listing_images: ListingImage[]
  shops?: Shop
  categories?: Category
}

export interface CartItem {
  id: string
  user_id: string
  listing_id: string
  quantity: number
  created_at: string
}

export interface CartItemWithListing extends CartItem {
  listings: ListingWithImages
}

export type OrderStatus = 'payment_confirmed' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'disputed' | 'cancelled'

export interface ShippingAddress {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  postal_code: string
  country: string
}

export interface Order {
  id: string
  buyer_id: string
  shop_id: string
  status: OrderStatus
  shipping_address: ShippingAddress | null
  tracking_number: string | null
  subtotal: number
  platform_fee: number
  seller_payout: number
  stripe_payment_intent_id: string | null
  delivered_at: string | null
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  listing_id: string | null
  quantity: number
  price_at_purchase: number
  title_at_purchase: string
  created_at: string
}

export interface OrderWithItems extends Order {
  order_items: OrderItem[]
  shops?: Shop
  profiles?: Profile
}

export interface Review {
  id: string
  order_id: string
  shop_id: string
  buyer_id: string
  rating: number
  comment: string | null
  seller_reply: string | null
  seller_replied_at: string | null
  created_at: string
}

export interface ReviewWithBuyer extends Review {
  profiles?: Profile
}

export interface WishlistItem {
  id: string
  user_id: string
  listing_id: string
  created_at: string
}

export interface Follow {
  id: string
  follower_id: string
  shop_id: string
  created_at: string
}

export interface Conversation {
  id: string
  buyer_id: string
  shop_id: string
  listing_id: string | null
  order_id: string | null
  last_message_at: string
  created_at: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  read_at: string | null
  created_at: string
}

export interface ConversationWithDetails extends Conversation {
  shops?: Shop
  profiles?: Profile
  listings?: Listing
  messages?: Message[]
}

export type ReportReason = 'counterfeit' | 'prohibited' | 'misleading' | 'scam' | 'other'
export type ReportStatus = 'pending' | 'reviewed' | 'actioned'

export interface ListingReport {
  id: string
  listing_id: string
  reporter_id: string
  reason: ReportReason
  details: string | null
  status: ReportStatus
  reviewed_by: string | null
  reviewed_at: string | null
  created_at: string
}

export type DisputeStatus = 'open' | 'resolved' | 'closed'

export interface Dispute {
  id: string
  order_id: string
  raised_by: string
  reason: string
  status: DisputeStatus
  resolution: string | null
  resolved_by: string | null
  resolved_at: string | null
  created_at: string
}
