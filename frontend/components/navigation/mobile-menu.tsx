"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null)
  const [categories, setCategories] = useState<any[]>([])

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error(err))
  }, [])

  if (!isOpen) return null

  return (
    <div className="md:hidden bg-white border-t border-border max-h-[calc(100vh-120px)] overflow-y-auto overflow-x-hidden">

      {/* Become Seller */}
      <div className="p-4 border-b border-border">
        <Link
          href="/seller/login"
          className="block w-full text-center py-2 px-4 bg-[#9f2089] text-white rounded-lg font-medium"
          onClick={onClose}
        >
          Become a Seller
        </Link>
      </div>

      {/* Categories */}
    <div className="divide-y divide-border overflow-x-hidden">

        {categories.map((category) => (
          <div key={category.category_id}>

            {/* CATEGORY */}
            <button
              onClick={() =>
                setExpandedCategory(
                  expandedCategory === category.category_id
                    ? null
                    : category.category_id
                )
              }
              className="flex items-center justify-between w-full p-4 text-left"
            >
              <span className="font-medium">{category.category_name}</span>

              <ChevronDown
                className={cn(
                  "h-5 w-5 transition-transform",
                  expandedCategory === category.category_id && "rotate-180"
                )}
              />
            </button>

            {/* ✅ SUBCATEGORIES (VERTICAL LIST) */}
            {expandedCategory === category.category_id && (
              <div className="bg-muted/30">

                {category.children.length > 0 ? (
                  category.children.map((sub: any) => (
                    <Link
                      key={sub.subcategory_id}
                      href={`/products?category=${category.category_slug}&subcategory=${sub.subcategory_id}`}
                      className="block px-6 py-2 text-sm text-muted-foreground hover:text-[#9f2089]"
                      onClick={onClose}
                    >
                      {sub.subcategory_name}
                    </Link>
                  ))
                ) : (
                  <p className="px-6 py-2 text-sm text-gray-400">
                    No subcategories
                  </p>
                )}

              </div>
            )}

          </div>
        ))}

      </div>
    </div>
  )
}