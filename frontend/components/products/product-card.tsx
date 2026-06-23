"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Heart, Star, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: any;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const router = useRouter();

  // ✅ SAFE ID FOR ROUTING
  const productId = product?.id || product?.product_id;
  if (!productId) return null; // Don't render if no ID

  // ✅ SAFE IMAGE EXTRACTION
  const getProductImage = (): string => {
    // ✅ FIRST: check images array
    if (product?.images && Array.isArray(product.images)) {
      return product.images[0];
    }

    // ✅ SECOND: fallback to image_url
    if (product?.image_url && typeof product.image_url === "string") {
      const firstImage = product.image_url.split(",")[0].trim();
      if (firstImage && firstImage !== "placeholder.png") {
        return `http://localhost:5000/uploads/${firstImage}`;
      }
    }

    return "/placeholder.png";
  };
  const productImage = getProductImage();

  // ✅ SAFE PRICE EXTRACTION
  const price = Math.floor(Number(product?.price || 0));
  const originalPrice = Math.floor(
    Number(product?.originalPrice || product?.mrp || 0),
  );
  const discount = Math.floor(
    Number(product?.discount || product?.discount_percentage || 0),
  );

  // ✅ SAFE NAME
  const productName = product?.name || product?.product_name || "Product";

  // ✅ SAFE SELLER
  const sellerName = product?.seller || product?.seller_name || "ShopHub";

  // ✅ RATING SAFETY
  const rating = Math.min(5, Math.max(1, Number(product?.rating || 4)));
  const reviewCount = Number(product?.reviews || product?.review_count || 0);
  const pv = Number(product?.pv || 0);

  return (
    <div
      onClick={() => router.push(`/product/${productId}`)}
      className={cn(
        "cursor-pointer group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border",
        className,
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
        {!imageError ? (
          <Image
            src={productImage}
            alt={productName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
            priority={false}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <span className="text-4xl font-bold text-gray-300">
              {productName.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => e.stopPropagation()}
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow opacity-0 group-hover:opacity-100"
          aria-label="Add to wishlist"
        >
          <Heart className="h-4 w-4 text-gray-600 hover:text-red-500 transition-colors" />
        </button>

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3 space-y-2">
        {/* Product Name */}
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 group-hover:text-[#9f2089] transition-colors">
          {productName}
        </h3>
        {/* Price Section */}
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-gray-900">
            ₹{price}
            {pv > 0 && (
              <span className="text-sm text-pink-500 ml-1">(PV: {pv})</span>
            )}
          </span>

          {originalPrice > price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{originalPrice}
            </span>
          )}
        </div>
        {/* EXTRA DETAILS */}
        <div className="text-xs text-gray-500 space-y-1">
          <p>Quantity: {product.quantity || 0}</p>
          <p>Cost Price: ₹{product.cost_price || 0}</p>
        </div>
        {/* Delivery Info
        <div className="flex items-center gap-1 text-xs text-gray-600">
          <Truck className="h-3 w-3" />
          <span>Free Delivery</span>
        </div> */}
        {/* Seller Info */}
        {/* <p className="text-xs text-gray-500 truncate">by {sellerName}</p> */}
      </div>
    </div>
  );
}
