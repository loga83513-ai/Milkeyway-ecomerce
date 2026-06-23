"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, ShoppingCart, Menu, X } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { ProfileDropdown } from "./profile-dropdown"
import { MobileMenu } from "./mobile-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MegaMenu } from "./mega-menu"

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
const [selectedCategory, setSelectedCategory] = useState<any>(null)
  const { totalItems } = useCart()
  useEffect(() => {
  fetch("http://localhost:5000/api/categories")
    .then(res => res.json())
    .then(data => setCategories(data))
    .catch(err => console.error(err))
}, [])
  

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
  <header className="sticky top-0 z-[999] bg-white shadow-sm">
     <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            
  <img
    src="/logo.png"
    alt="MilkyWay Logo"
    className="h-10 w-auto object-contain"
  />
</Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Tasty Masla, Grocery or Search by Product Code"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 h-10 bg-muted/50 border-none focus-visible:ring-[#9f2089]"
              />
            </div>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Become a Seller - Desktop */}
            <Link href="/seller/login" className="hidden lg:block">
              <Button variant="outline" size="sm" className="border-[#9f2089] text-[#9f2089] hover:bg-[#9f2089]/10">
                Become a Seller
              </Button>
            </Link>

            {/* Profile Dropdown */}
            <ProfileDropdown />

            {/* Cart */}
            <Link href="/cart" className="relative p-2 hover:bg-muted rounded-full transition-colors">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-[#9f2089] text-white text-xs font-medium rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-full transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Try Saree, Kurti or Search by Product Code"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 h-10 bg-muted/50 border-none focus-visible:ring-[#9f2089]"
            />
          </div>
        </form>
      </div>
      <div className="hidden md:block">
  <MegaMenu />
</div>
{/* MOBILE HORIZONTAL CATEGORIES */}
<div className="md:hidden overflow-x-auto border-t border-b bg-white">
  <div className="flex gap-3 px-3 py-2 min-w-max">
    {categories.map((cat) => (
  <button
    key={cat.category_id}
    onClick={() => setSelectedCategory(cat)}
    className={`px-4 py-1 rounded-full text-sm whitespace-nowrap ${
      selectedCategory?.category_id === cat.category_id
        ? "bg-[#9f2089] text-white"
        : "bg-gray-100"
    }`}
  >
    {cat.category_name}
  </button>
))}
  </div>
</div>

{/* SUBCATEGORIES */}
{selectedCategory && (
  <div className="md:hidden bg-gray-50 px-4 py-2">
    {selectedCategory?.children?.length > 0 ? (
      selectedCategory.children.map((sub: any) => (
        <Link
          key={sub.subcategory_id}
          href={`/products?category=${selectedCategory.category_slug}&subcategory=${sub.subcategory_id}`}
          className="block py-2 text-sm border-b text-gray-700"
        >
          {sub.subcategory_name}
        </Link>
      ))
    ) : (
      <p className="text-sm text-gray-400">No subcategories</p>
    )}
  </div>
)}

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  )
}
