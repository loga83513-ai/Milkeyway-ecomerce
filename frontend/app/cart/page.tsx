"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { MegaMenu } from "@/components/navigation/mega-menu"
import { Footer } from "@/components/navigation/footer"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ChevronRight,
  Truck,
  Shield,
  Tag
} from "lucide-react"

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, totalSavings, clearCart } = useCart()
  const { user } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleRemoveItem = (id: string, name: string) => {
    removeItem(id)
    toast.success(`${name} removed from cart`)
  }

  const handleCheckout = () => {
    if (!user) {
      toast.error("Please login to continue")
      router.push("/login")
      return
    }
    router.push("/checkout")
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        {/* <MegaMenu /> */}
        
        <main className="flex-1 bg-muted/30 flex items-center justify-center py-12">
          <div className="text-center px-4">
            <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">
              Looks like you haven&apos;t added anything to your cart yet
            </p>
            <Link href="/products">
              <Button className="bg-[#9f2089] hover:bg-[#7a1968] text-white">
                Start Shopping
              </Button>
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* <MegaMenu /> */}
      
      <main className="flex-1 bg-muted/30">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-[#9f2089]">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">Shopping Cart</span>
          </nav>
        </div>

        <div className="container mx-auto px-4 pb-8">
          <h1 className="text-2xl font-bold text-foreground mb-6">
            Shopping Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
          </h1>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-lg shadow-sm p-4 flex gap-4"
                >
                  {/* Product Image */}
                  {/* Product Image */}
<div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
  <img
    src={item.image}
    alt={item.name}
    className="w-full h-full object-cover"
  />
</div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <Link 
                      href={`/product/${item.id}`}
                      className="text-foreground font-medium hover:text-[#9f2089] line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    
                    <p className="text-sm text-muted-foreground mt-1">
                      Sold by: {item.seller}
                    </p>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-lg font-bold text-foreground">
                        ₹{item.price}
                      </span>
                      {item.originalPrice > item.price && (
                        <>
                          <span className="text-sm text-muted-foreground line-through">
                            ₹{item.originalPrice}
                          </span>
                          <span className="text-sm text-green-600 font-medium">
                            {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% off
                          </span>
                        </>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 border border-border rounded hover:bg-muted"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 border border-border rounded hover:bg-muted"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemoveItem(item.id, item.name)}
                        className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Clear Cart */}
              <button
                onClick={() => {
                  clearCart()
                  toast.success("Cart cleared")
                }}
                className="text-sm text-muted-foreground hover:text-red-600"
              >
                Clear entire cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Price Details
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price ({totalItems} items)</span>
                    <span className="text-foreground">₹{totalPrice + totalSavings}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-₹{totalSavings}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Charges</span>
                    <span className="text-green-600">FREE</span>
                  </div>
                  <div className="pt-3 border-t border-border flex justify-between font-semibold text-foreground">
                    <span>Total Amount</span>
                    <span>₹{totalPrice}</span>
                  </div>
                </div>

                {totalSavings > 0 && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-2 text-sm text-green-700">
                    <Tag className="h-4 w-4" />
                    You will save ₹{totalSavings} on this order
                  </div>
                )}

                <Button
                  onClick={handleCheckout}
                  disabled={isLoading}
                  className="w-full mt-6 h-12 bg-[#9f2089] hover:bg-[#7a1968] text-white"
                >
                  {isLoading ? "Processing..." : "Proceed to Checkout"}
                </Button>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Truck className="h-5 w-5 text-[#9f2089]" />
                    <span>Free Delivery on orders above ₹199</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Shield className="h-5 w-5 text-[#9f2089]" />
                    <span>100% Secure Payments</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
