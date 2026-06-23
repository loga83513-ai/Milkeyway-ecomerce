"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useParams } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { useCart } from "@/contexts/cart-context"
import { ProductCard } from "@/components/products/product-card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Minus, Plus, ZoomIn } from "lucide-react"

export default function ProductPage() {
  const { id } = useParams()
  const { addItem } = useCart()

  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [similarProducts, setSimilarProducts] = useState<any[]>([])
  const [mainImageIndex, setMainImageIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })

  // =========================
  // FETCH PRODUCT
  // =========================
  useEffect(() => {
    if (!id) return

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`)
        const data = await res.json()

        const productData =
          Array.isArray(data) ? data[0] :
          data.product ? data.product :
          data

        setProduct(productData) // ✅ FIXED

      } catch (err) {
        console.error("❌ Error fetching product:", err)
        toast.error("Failed to load product")
      }
    }

    fetchProduct()
  }, [id])

  // =========================
  // SIMILAR PRODUCTS
  // =========================
  useEffect(() => {
    if (!product?.subcategory_id) return

    fetch(`http://localhost:5000/api/products/similar/${product.subcategory_id}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setSimilarProducts(data.filter((p: any) => p.id !== product.id).slice(0, 8))
        }
      })
  }, [product])

  // =========================
  // IMAGES
  // =========================
  const getMainImages = () => {
    if (!product?.image_url) return ["https://via.placeholder.com/400"]

    return product.image_url.split(",").map((img: string) =>
      `http://localhost:5000/uploads/${img.trim()}`
    )
  }

  const mainImages = getMainImages()
  const displayImage = mainImages[mainImageIndex]

  // =========================
  // PRICE
  // =========================
  const displayPrice = product?.price || 0
  const displayMRP = product?.mrp || displayPrice
  const displayStock = product?.stock || 0
  const stockStatus = displayStock > 0 ? "In Stock" : "Out of Stock"
  const stockColor = displayStock > 0 ? "text-green-600" : "text-red-600"

  // =========================
  // ADD TO CART
  // =========================
  const handleAddToCart = () => {
    addItem({
      id: String(product.id),
      name: product.product_name,
      price: displayPrice,
      originalPrice: displayMRP,
      image: displayImage,
      quantity,
      seller: product.seller_name
    })

    toast.success("Added to cart ✅")
  }

  if (!product) return <div className="p-10 text-center">Loading...</div>

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">

        {/* MAIN SECTION */}
        <div className="grid md:grid-cols-2 gap-10 bg-white p-8 rounded-xl shadow">

          {/* IMAGE */}
          <div className="space-y-4">
            <div
              className="relative aspect-square bg-[#f9e6c8] rounded-xl overflow-hidden"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setZoomPosition({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100
                })
              }}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <Image
                src={displayImage}
                alt="product"
                fill
                className={`object-contain ${isZoomed ? "scale-150" : ""}`}
                style={{
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                }}
              />
            </div>

            {/* thumbnails */}
            <div className="flex gap-2">
            {mainImages.map((img: string, i: number) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setMainImageIndex(i)}
                  className="w-16 h-16 object-cover border cursor-pointer"
                />
              ))}
            </div>
          </div>

          {/* DETAILS */}
          <div className="space-y-5">

            <h1 className="text-3xl font-bold">{product.product_name}</h1>

            {/* rating */}
            <p className="text-yellow-500 text-sm">
              ★★★★☆ <span className="text-gray-500">(4.5 • 123 reviews)</span>
            </p>

            {/* weight */}
            {product.weight && (
              <p className="text-gray-600 text-sm">{product.weight} GM</p>
            )}

            {/* price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-[#9f2089]">₹{displayPrice}</span>
              {displayMRP > displayPrice && (
                <span className="line-through text-gray-400">₹{displayMRP}</span>
              )}
            </div>

            {/* stock */}
            <p className={stockColor}>● {stockStatus}</p>

            {/* description */}
            <div>
              <h3 className="font-semibold">Description</h3>
              <p className="text-gray-600 text-sm">
                {product.description}
              </p>
            </div>

            {/* tags */}
            <div className="flex gap-2">
              <span className="bg-gray-100 px-3 py-1 text-xs rounded">masala</span>
              <span className="bg-gray-100 px-3 py-1 text-xs rounded">spices</span>
              <span className="bg-gray-100 px-3 py-1 text-xs rounded">powder</span>
            </div>

            {/* quantity */}
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus />
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>
                <Plus />
              </button>
            </div>

            {/* buttons */}
            <div className="flex gap-4">
              <Button className="flex-1 bg-[#9f2089]" onClick={handleAddToCart}>
                Add To Cart
              </Button>

              <Button className="flex-1 bg-orange-500">
                Buy Now
              </Button>
            </div>

          </div>
        </div>

        {/* SIMILAR */}
        {similarProducts.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4">Similar Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {similarProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  )
}