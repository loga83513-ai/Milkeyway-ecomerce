"use client"

import { useState, Suspense, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Navbar } from "@/components/navigation/navbar"
// import { MegaMenu } from "@/components/navigation/mega-menu"
import { Footer } from "@/components/navigation/footer"
import { ProductCard } from "@/components/products/product-card"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

function ProductsContent() {
  const searchParams = useSearchParams()

  // ✅ EXTRACT QUERY PARAMS
  const categorySlug = searchParams.get("category")
  const subcategoryId = searchParams.get("subcategory")
  const search = searchParams.get("search")

  // ✅ STATE MANAGEMENT
  const [categories, setCategories] = useState<any[]>([])
  const [subcategories, setSubcategories] = useState<any[]>([])
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000])

  // ✅ LOADING STATES (for each section independently)
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [productsLoading, setProductsLoading] = useState(false)

  // ✅ FIND CURRENT CATEGORY FROM SLUG
  const currentCategory = categories.find((c: any) => c.slug === categorySlug) || null

  // ✅ FILTER SUBCATEGORIES FOR CURRENT CATEGORY
  const currentSubcategories = currentCategory
    ? subcategories.filter((s: any) => Number(s.category_id) === Number(currentCategory.category_id))
    : []

  // ✅ FETCH CATEGORIES & SUBCATEGORIES ONCE (independent)
  useEffect(() => {
    const loadCategoriesAndSubcategories = async () => {
      try {
        const [catRes, subRes] = await Promise.all([
          fetch("http://localhost:5000/api/categories"),
          fetch("http://localhost:5000/api/categories/subcategories")
        ])

        if (!catRes.ok || !subRes.ok) throw new Error("Failed to fetch categories")

        const catData = await catRes.json()
        const subData = await subRes.json()

        setCategories(Array.isArray(catData) ? catData : [])
        setSubcategories(Array.isArray(subData) ? subData : [])
      } catch (err) {
        console.error("❌ Category Load Error:", err)
        setCategories([])
        setSubcategories([])
      } finally {
        setCategoriesLoading(false)
      }
    }

    loadCategoriesAndSubcategories()
  }, [])

  // ✅ FETCH FILTERED PRODUCTS (when category/subcategory/price/search changes)
  useEffect(() => {
    const loadFilteredProducts = async () => {
      setProductsLoading(true)
      try {
        // Build filter URL with query params
        const params = new URLSearchParams()
        
        if (categorySlug) params.append("category", categorySlug)
        if (subcategoryId) params.append("subcategory", subcategoryId)
        params.append("min", String(priceRange[0]))
        params.append("max", String(priceRange[1]))

        const url = `http://localhost:5000/api/products/filter?${params.toString()}`
        
        const response = await fetch(url)
        if (!response.ok) throw new Error("Failed to fetch products")

        let data = await response.json()
        data = Array.isArray(data) ? data : []

        // ✅ CLIENT-SIDE SEARCH FILTER (if search param exists)
        if (search) {
          data = data.filter((p: any) =>
            p.product_name?.toLowerCase().includes(search.toLowerCase()) ||
            p.description?.toLowerCase().includes(search.toLowerCase())
          )
        }

        setFilteredProducts(data)
      } catch (err) {
        console.error("❌ Product Load Error:", err)
        setFilteredProducts([])
      } finally {
        setProductsLoading(false)
      }
    }

    loadFilteredProducts()
  }, [categorySlug, subcategoryId, priceRange, search])

  // ✅ DETERMINE PAGE TITLE
  const pageTitle = currentCategory ? currentCategory.category_name : "All Products"

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* <MegaMenu /> */}

      <main className="flex-1 bg-muted/30">

        {/* BREADCRUMB */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>

            {currentCategory && (
              <>
                <ChevronRight className="h-4 w-4" />
                <span>{currentCategory.category_name}</span>
              </>
            )}
          </nav>
        </div>

        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row gap-6">

            {/* FILTERS SIDEBAR */}
            <aside className="lg:w-64">
              <div className="bg-white p-4 rounded shadow">

                <h3 className="font-semibold mb-4">Filters</h3>

                {/* PRICE FILTER */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">Price</h4>
                  <div className="space-y-2">
                    {[[0, 500], [500, 1000], [1000, 2000], [2000, 5000]].map(([min, max]) => (
                      <label key={`${min}-${max}`} className="flex items-center gap-2 text-sm cursor-pointer hover:text-[#9f2089]">
                        <input
                          type="radio"
                          name="price"
                          checked={priceRange[0] === min && priceRange[1] === max}
                          onChange={() => setPriceRange([min, max])}
                          className="cursor-pointer"
                        />
                        <span>₹{min.toLocaleString()} - ₹{max.toLocaleString()}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* CATEGORIES FILTER (when no category selected) */}
                {!categorySlug && !categoriesLoading && categories.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Categories</h4>
                    <div className="space-y-2">
                      {categories.map((cat: any) => (
                        <Link
                          key={cat.category_id}
                          href={`/products?category=${cat.slug}`}
                          className="text-sm text-muted-foreground hover:text-[#9f2089] transition-colors block"
                        >
                          {cat.category_name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUBCATEGORIES FILTER (when category selected) */}
                {categorySlug && !categoriesLoading && currentSubcategories.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Subcategories</h4>
                    <div className="space-y-2">
                      <Link
                        href={`/products?category=${categorySlug}`}
                        className={cn(
                          "text-sm block transition-colors",
                          !subcategoryId
                            ? "text-[#9f2089] font-semibold"
                            : "text-muted-foreground hover:text-[#9f2089]"
                        )}
                      >
                        All in {currentCategory?.category_name}
                      </Link>
                      {currentSubcategories.map((sub: any) => (
                        <Link
                          key={sub.subcategory_id}
                          href={`/products?category=${categorySlug}&subcategory=${sub.subcategory_id}`}
                          className={cn(
                            "text-sm block transition-colors",
                            String(subcategoryId) === String(sub.subcategory_id)
                              ? "text-[#9f2089] font-semibold"
                              : "text-muted-foreground hover:text-[#9f2089]"
                          )}
                        >
                          {sub.subcategory_name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </aside>

            {/* PRODUCTS SECTION */}
            <div className="flex-1">

              {/* HEADER */}
              <div className="bg-white p-4 mb-4 rounded shadow">
                <h1 className="text-xl font-semibold text-foreground">{pageTitle}</h1>
                {!productsLoading && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {filteredProducts.length} products
                  </p>
                )}
              </div>

              {/* PRODUCTS GRID OR EMPTY STATE */}
              {productsLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {/* SKELETON LOADING PLACEHOLDERS */}
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                      <div className="aspect-[3/4] bg-gray-200 rounded mb-3"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredProducts.map((product: any) => (
                    <ProductCard
                      key={product.id || product.product_id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white p-10 rounded text-center">
                  <p className="text-muted-foreground">No products found matching your filters.</p>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  )
}