import Link from "next/link"
import { 
  Palette, 
  Gem, 
  Coffee, 
  Scissors, 
  Box, 
  Camera, 
  TreeDeciduous, 
  Sparkles, 
  FileText, 
  Layers,
  type LucideIcon 
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Category } from "@/lib/types/database"

const iconMap: Record<string, LucideIcon> = {
  palette: Palette,
  gem: Gem,
  coffee: Coffee,
  scissors: Scissors,
  box: Box,
  camera: Camera,
  "tree-deciduous": TreeDeciduous,
  sparkles: Sparkles,
  "file-text": FileText,
  layers: Layers,
}

interface CategoryCardProps {
  category: Category
  className?: string
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  const Icon = iconMap[category.icon || "layers"] || Layers

  return (
    <Link
      href={`/browse?category=${category.slug}`}
      className={cn(
        "group flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-md",
        className
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary-foreground/20">
        <Icon className="h-7 w-7" />
      </div>
      <span className="font-medium">{category.name}</span>
    </Link>
  )
}
