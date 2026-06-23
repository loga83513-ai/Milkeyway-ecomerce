"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
// import { MegaMenu } from "@/components/navigation/mega-menu"
import { Footer } from "@/components/navigation/footer"
import { useCart } from "@/contexts/cart-context"
import { ProductCard } from "@/components/products/product-card"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Minus, Plus, ZoomIn } from "lucide-react"

export default function ProductPage() {
  const { id } = useParams()
  const router = useRouter()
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

        if (!data) {
          toast.error("Product not found")
          return
        }

        setProduct(data)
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
    if (!product?.subcategory_id) {
      setSimilarProducts([])
      return
    }

    fetch(`http://localhost:5000/api/products/similar/${product.subcategory_id}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const filtered = data.filter((p: any) => p.id !== product.id)
          setSimilarProducts(filtered.slice(0, 8))
        }
      })
  }, [product])

  // =========================
  // IMAGES
  // =========================
  const getMainImages = (): string[] => {
    const images: string[] = []

    if (product?.image_url) {
      product.image_url.split(",").forEach((url: string) => {
        if (url.trim()) {
          images.push(`http://localhost:5000/uploads/${url.trim()}`)
        }
      })
    }

    if (images.length === 0) {
      images.push("https://via.placeholder.com/400")
    }

    return images
  }

  const mainImages = getMainImages()
  const displayImage = mainImages[mainImageIndex]

  // =========================
  // PRICE
  // =========================
  const displayPrice = Number(product?.price || 0)
  const displayMRP = Number(product?.mrp || displayPrice)

  // ✅ FIXED STOCK LOGIC ONLY
  const displayStock = Number(
    product?.stock || product?.quantity || 10
  )

  const stockStatus = displayStock > 0 ? "In Stock" : "Out of Stock"
  const stockColor = displayStock > 0 ? "text-green-600" : "text-red-600"
  const discount = Number(product?.discount_percentage || 0)

  // =========================
  // ADD TO CART
  // =========================
  const handleAddToCart = () => {
    if (displayStock <= 0) {
      toast.error("Out of stock")
      return
    }

    addItem({
      id: String(product?.id),
      name: product?.product_name || "Product",
      price: Number(displayPrice),
      originalPrice: Number(displayMRP),
      image: displayImage,
      quantity,
      seller: product?.seller_name || "ShopHub",
      size: product?.size ?? undefined,
      color: product?.color ?? undefined
    })

    toast.success("Added to cart ✅")
  }

  // =========================
  // BUY NOW
  // =========================
  const handleBuyNow = () => {
    if (displayStock <= 0) {
      toast.error("Product is out of stock")
      return
    }

    addItem({
      id: String(product?.id),
      name: product?.product_name || "Product",
      price: Number(displayPrice),
      originalPrice: Number(displayMRP),
      image: displayImage,
      quantity,
      seller: product?.seller_name || "ShopHub Seller",
      size: product?.size ?? undefined,
      color: product?.color ?? undefined
    })

    toast.success("Added to cart and redirecting to checkout")
    router.push("/checkout")
  }

  if (!product) return <div>Loading...</div>

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      {/* <MegaMenu /> */}
<main className="flex-1 container mx-auto px-6 py-8">
 <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* IMAGE */}
          {/* IMAGE SECTION */}
<div className="space-y-0">
<div className="relative h-[420px] bg-[#f9e6c8] rounded-xl overflow-hidden">
  <Image
    src={displayImage}
    alt="Product"
    fill
    className="object-cover"
    />

    {discount > 0 && (
      <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded text-sm">
        {discount}% OFF
      </div>
    )}
  </div>

  <div className="flex gap-2">
    {mainImages.map((img: string, i: number) => (
      <button
        key={i}
        onClick={() => setMainImageIndex(i)}
        className={`w-16 h-16 border rounded ${
          i === mainImageIndex ? "border-[#9f2089]" : ""
        }`}
      >
        <Image src={img} alt="thumb" fill className="object-cover" />
      </button>
    ))}
  </div>
</div>

          {/* DETAILS */}
         {/* DETAILS SECTION */}
<div className="space-y-5 flex flex-col justify-between">
  {/* NAME */}
  <div>
   <h1 className="text-2xl font-bold text-gray-900">
      {product.product_name}
    </h1>
    <div className="flex items-center gap-2 mt-1">
  <div className="bg-green-600 text-white text-xs px-2 py-[2px] rounded">
    4.2 ★
  </div>
  <span className="text-xs text-gray-500">(120 ratings)</span>
</div>

    {product.brand && (
      <p className="text-sm text-gray-500 mt-1">
        Brand: {product.brand}
      </p>
    )}
  </div>

  {/* PRICE */}
  <div>
    <span className="text-xl font-bold text-[#9f2089]">
      ₹{displayPrice}
    </span>
    {displayMRP > displayPrice && (
      <span className="ml-3 text-gray-400 line-through">
        ₹{displayMRP}
      </span>
    )}
  </div>

  {/* WEIGHT */}
  {product.weight && (
  <div className="text-sm text-gray-700">
    <strong>Weight:</strong> {product.weight} {product.weight_unit || "g"}
  </div>
)}

  {/* STOCK */}
  <p className={`font-semibold ${stockColor}`}>
    {stockStatus}
  </p>

  {/* DESCRIPTION */}
  <div className="mt-2">
  <h3 className="text-sm font-semibold">Description</h3>
    <p className="text-gray-600 text-sm mt-1">
      {product.description || "No description"}
    </p>
  </div>

  {/* QUANTITY */}
  <div className="flex items-center gap-4 border w-fit px-3 py-2 rounded">
    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
      <Minus size={16} />
    </button>

    <span>{quantity}</span>

    <button onClick={() => setQuantity(quantity + 1)}>
      <Plus size={16} />
    </button>
  </div>

  {/* BUTTONS */}
  <div className="flex gap-4">
    <button
      onClick={handleAddToCart}
      className="flex-1 bg-[#9f2089] text-white py-3 rounded-lg"
    >
      Add to Cart
    </button>

    <button
      onClick={handleBuyNow}
      className="flex-1 bg-orange-500 text-white py-3 rounded-lg"
    >
      Buy Now
    </button>
  </div>
</div>
        </div>

        {/* SIMILAR */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {similarProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}