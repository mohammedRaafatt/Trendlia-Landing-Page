import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Menu, Search, Heart } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-2xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Trendlia
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/shop"
              className="text-sm font-medium text-foreground/80 hover:text-secondary transition-colors"
            >
              Shop
            </Link>
            <Link href="/new" className="text-sm font-medium text-foreground/80 hover:text-secondary transition-colors">
              New Arrivals
            </Link>
            <Link
              href="/collections"
              className="text-sm font-medium text-foreground/80 hover:text-secondary transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/sale"
              className="text-sm font-medium text-accent hover:text-accent/80 transition-colors font-semibold"
            >
              Sale
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hidden md:flex hover:text-secondary">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:flex hover:text-primary">
            <Heart className="h-5 w-5" />
            <span className="sr-only">Wishlist</span>
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="hover:text-secondary">
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Shopping cart</span>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
