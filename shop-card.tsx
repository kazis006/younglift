import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Palette, Users, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4 py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Discover Unique <span className="text-primary">Handcrafted</span> Art & Creations
          </h1>
          
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl text-pretty">
            Connect with talented artisans and discover one-of-a-kind pieces. From paintings to pottery, 
            find treasures that tell a story.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/browse">
                Start Exploring
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/sell">
                Become a Seller
              </Link>
            </Button>
          </div>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center rounded-xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Palette className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">Unique Creations</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Every piece is handcrafted with passion and creativity
            </p>
          </div>
          
          <div className="flex flex-col items-center rounded-xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">Support Artists</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Buy directly from independent creators worldwide
            </p>
          </div>
          
          <div className="flex flex-col items-center rounded-xl bg-card p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">Secure Shopping</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Protected payments and verified sellers you can trust
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
