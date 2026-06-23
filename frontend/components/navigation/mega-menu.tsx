"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface MegaMenuColumnProps {
  title: string
  items: any[]
  categorySlug: string
}

function MegaMenuColumn({ title, items, categorySlug }: MegaMenuColumnProps) {
  return (
    <div className="min-w-[160px]">
      <h4 className="font-semibold text-foreground mb-3 text-sm">{title}</h4>
      <ul className="space-y-2">

        {items.map((item, index) => {
          const subId = item.subcategory_id || item.id || index
          const subName = item.subcategory_name || item.name || "No Name"

          return (
            <li key={subId}>
              <Link
                href={`/products?category=${categorySlug}&subcategory=${subId}`}
                className="text-sm text-muted-foreground hover:text-[#9f2089] transition-colors block"
              >
                {subName}
              </Link>
            </li>
          )
        })}

      </ul>
    </div>
  )
}

interface MegaMenuDropdownProps {
  category: any
  isOpen: boolean
  setActiveCategory: (value: string | null) => void
}

function MegaMenuDropdown({ category, isOpen, setActiveCategory }: MegaMenuDropdownProps) {
  if (!isOpen) return null

  const subItems = category.children || []

  return (
  <div className="absolute top-full left-0 w-[200px] bg-white border shadow-md z-50 rounded-md"
      
      // 🔥 FIX → keep dropdown open when hovering
      onMouseEnter={() => setActiveCategory(category.category_slug)}
      onMouseLeave={() => setActiveCategory(null)}
    >
      <div className="container mx-auto px-4 py-6">
      <div className="flex flex-col space-y-2">
  {subItems.map((item: any, index: number) => {
    const subId = item.subcategory_id || index
    const subName = item.subcategory_name || "No Name"

    return (
      <Link
        key={subId}
        href={`/products?category=${category.category_slug}&subcategory=${subId}`}
        className="px-3 py-2 text-sm text-muted-foreground hover:text-[#9f2089] hover:bg-[#f5f5f5] rounded-md transition"
      >
        {subName}
      </Link>
    )
  })}
</div>
      </div>
    </div>
  )
}

export function MegaMenu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [categories, setCategories] = useState<any[]>([])
useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/categories")

      if (!res.ok) {
        throw new Error("API not responding")
      }

      const data = await res.json()
      console.log("🔥 Mega Menu Data:", data)

      setCategories(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("❌ Fetch Error:", error)
    }
  }

  fetchCategories()
}, [])

  return (
  <nav className="bg-white border-b border-border relative overflow-visible">
      <div className="container mx-auto px-4">
       <ul className="flex items-center gap-1 py-2">

          {categories.map((category, index) => {

            const catId = category.id || category.category_id || index
            const catName = category.category_name || category.name || "Category"
            const catSlug = category.slug || category.category_slug

            return (
              <li
                key={catId}
                className="relative"

                // 🔥 FIX → delay added
              onMouseEnter={() => setActiveCategory(category.category_slug)}
onMouseLeave={() => setActiveCategory(null)}
              >
                <Link
                  href={`/products?category=${catSlug}`}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 text-sm font-medium whitespace-nowrap rounded-md transition-colors",
                    activeCategory === catSlug
                      ? "text-[#9f2089] bg-[#9f2089]/5"
                      : "text-foreground hover:text-[#9f2089] hover:bg-[#9f2089]/5"
                  )}
                >
                  {catName}

                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      activeCategory === catSlug && "rotate-180"
                    )}
                  />
                </Link>

                <MegaMenuDropdown
                  category={category}
                  isOpen={activeCategory === catSlug}
                  setActiveCategory={setActiveCategory}
                  
                />
              </li>
            )
          })}

        </ul>
      </div>
    </nav>
  )
}