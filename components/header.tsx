"use client"

import { useState } from "react"
import { Search, ShoppingCart, Menu, X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useRouter } from "next/navigation"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { itemCount } = useCart()
  const router = useRouter()

  return (
    <header className="z-50 bg-white/95 backdrop-blur-xl border-b border-border shadow-sm">
      <div className="flex items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-2">
          <span className="font-black text-2xl tracking-tight text-foreground">Parapele</span>
        </div>

        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 lg:max-w-lg">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Buscar produtos..."
              className="w-full px-5 py-3 bg-muted/30 text-foreground placeholder-muted-foreground rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--tiktok-cyan)] border border-border font-medium transition-all"
            />
            <Search className="absolute right-4 top-3.5 w-5 h-5 text-muted-foreground" />
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hover:bg-muted/50 rounded-full">
            <Heart className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-muted/50 rounded-full"
            onClick={() => router.push("/checkout")}
          >
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 tiktok-gradient text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                {itemCount}
              </span>
            )}
          </Button>
          <Button className="tiktok-gradient text-white hover:opacity-90 rounded-full px-6 py-2 font-bold shadow-md transition-all">
            Entrar
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <Button variant="ghost" size="icon" className="hover:bg-muted/50 rounded-full">
            <Search className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-muted/50 rounded-full"
            onClick={() => router.push("/checkout")}
          >
            <ShoppingCart className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 tiktok-gradient text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                {itemCount}
              </span>
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="hover:bg-muted/50 rounded-full"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border px-4 py-4 space-y-3 bg-white/95 backdrop-blur-xl">
          <input
            type="text"
            placeholder="Buscar produtos..."
            className="w-full px-5 py-3 bg-muted/30 text-foreground placeholder-muted-foreground rounded-full focus:outline-none focus:ring-2 focus:ring-[var(--tiktok-cyan)] border border-border font-medium"
          />
          <Button className="w-full tiktok-gradient text-white hover:opacity-90 rounded-full py-3 font-bold shadow-md">
            Entrar
          </Button>
        </div>
      )}
    </header>
  )
}

export default Header
