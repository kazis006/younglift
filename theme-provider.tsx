import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp, Users } from "lucide-react"

export function SellerCTA() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl lg:text-4xl">
            Turn Your Passion Into Profit
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Join thousands of artists selling their handmade creations on YOUNG LIFT. 
            Low fees, powerful tools, and a community that supports your craft.
          </p>
          
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/20">
                <DollarSign className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-semibold">Low Fees</h3>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Only 10% commission on sales
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/20">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-semibold">Powerful Tools</h3>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Analytics, inventory, and more
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/20">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-semibold">Growing Community</h3>
              <p className="mt-1 text-sm text-primary-foreground/80">
                Reach art lovers worldwide
              </p>
            </div>
          </div>
          
          <div className="mt-10">
            <Button 
              size="lg" 
              variant="secondary" 
              asChild
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href="/sell">
                Start Selling Today
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
