export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  discount: number
  images: string[]
  category: string
  subcategory: string
  type: string
  seller: string
  sellerId: string
  rating: number
  reviews: number
  inStock: boolean
  freeDelivery: boolean
  tags: string[]
}

// Generate sample products
export const products: Product[] = [
  // Women Ethnic - Sarees
  {
    id: "p1",
    name: "Banarasi Silk Saree",
    description: "Beautiful handwoven Banarasi silk saree with intricate zari work. Perfect for weddings and special occasions.",
    price: 1299,
    originalPrice: 2999,
    discount: 57,
    images: ["/products/saree1.jpg", "/products/saree1-2.jpg"],
    category: "Women Ethnic",
    subcategory: "Sarees",
    type: "Silk Sarees",
    seller: "Ethnic Treasures",
    sellerId: "s1",
    rating: 4.5,
    reviews: 234,
    sizes: ["Free Size"],
    colors: ["Red", "Blue", "Green", "Pink"],
    inStock: true,
    freeDelivery: true,
    tags: ["trending", "wedding"]
  },
  {
    id: "p2",
    name: "Cotton Handloom Saree",
    description: "Comfortable cotton handloom saree for daily wear. Light and breathable fabric.",
    price: 599,
    originalPrice: 1299,
    discount: 54,
    images: ["/products/saree2.jpg"],
    category: "Women Ethnic",
    subcategory: "Sarees",
    type: "Cotton Sarees",
    seller: "Handloom Hub",
    sellerId: "s2",
    rating: 4.2,
    reviews: 156,
    sizes: ["Free Size"],
    colors: ["White", "Yellow", "Orange"],
    inStock: true,
    freeDelivery: false,
    tags: ["daily-wear"]
  },
  // Women Ethnic - Kurtis
  {
    id: "p3",
    name: "Anarkali Cotton Kurti",
    description: "Elegant Anarkali style cotton kurti with beautiful embroidery. Perfect for casual and festive occasions.",
    price: 449,
    originalPrice: 999,
    discount: 55,
    images: ["/products/kurti1.jpg"],
    category: "Women Ethnic",
    subcategory: "Kurtis",
    type: "Anarkali Kurtis",
    seller: "Fashion Fiesta",
    sellerId: "s3",
    rating: 4.3,
    reviews: 312,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Blue", "Maroon", "Green"],
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller"]
  },
  {
    id: "p4",
    name: "Rayon Long Kurti",
    description: "Stylish rayon long kurti with side slits. Comfortable and trendy.",
    price: 399,
    originalPrice: 899,
    discount: 56,
    images: ["/products/kurti2.jpg"],
    category: "Women Ethnic",
    subcategory: "Kurtis",
    type: "Long Kurtis",
    seller: "Style Street",
    sellerId: "s4",
    rating: 4.1,
    reviews: 189,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Wine"],
    inStock: true,
    freeDelivery: true,
    tags: ["trending"]
  },
  // Men - T-Shirts
  {
    id: "p5",
    name: "Round Neck Cotton T-Shirt",
    description: "Premium quality cotton t-shirt with round neck. Perfect for casual outings.",
    price: 299,
    originalPrice: 699,
    discount: 57,
    images: ["/products/tshirt1.jpg"],
    category: "Men",
    subcategory: "T-Shirts",
    type: "Round Neck",
    seller: "Men's World",
    sellerId: "s5",
    rating: 4.4,
    reviews: 567,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Grey", "Navy"],
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller", "daily-wear"]
  },
  {
    id: "p6",
    name: "Polo T-Shirt",
    description: "Classic polo t-shirt with collar. Great for semi-formal occasions.",
    price: 449,
    originalPrice: 999,
    discount: 55,
    images: ["/products/tshirt2.jpg"],
    category: "Men",
    subcategory: "T-Shirts",
    type: "Polo T-Shirts",
    seller: "Urban Style",
    sellerId: "s6",
    rating: 4.3,
    reviews: 234,
    sizes: ["M", "L", "XL"],
    colors: ["Red", "Blue", "Green"],
    inStock: true,
    freeDelivery: false,
    tags: ["premium"]
  },
  // Electronics
  {
    id: "p7",
    name: "Wireless Bluetooth Earbuds",
    description: "TWS earbuds with active noise cancellation and 24-hour battery life.",
    price: 799,
    originalPrice: 2499,
    discount: 68,
    images: ["/products/earbuds1.jpg"],
    category: "Electronics",
    subcategory: "Audio",
    type: "TWS Earbuds",
    seller: "Tech Zone",
    sellerId: "s7",
    rating: 4.0,
    reviews: 1234,
    colors: ["Black", "White"],
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller", "trending"]
  },
  {
    id: "p8",
    name: "10000mAh Power Bank",
    description: "Fast charging power bank with dual USB ports. Slim and portable design.",
    price: 599,
    originalPrice: 1499,
    discount: 60,
    images: ["/products/powerbank1.jpg"],
    category: "Electronics",
    subcategory: "Accessories",
    type: "Power Banks",
    seller: "Power Plus",
    sellerId: "s8",
    rating: 4.2,
    reviews: 876,
    colors: ["Black", "Blue"],
    inStock: true,
    freeDelivery: true,
    tags: ["trending"]
  },
  // Home & Kitchen
  {
    id: "p9",
    name: "Non-Stick Cookware Set",
    description: "5-piece non-stick cookware set with glass lids. Induction compatible.",
    price: 1299,
    originalPrice: 3499,
    discount: 63,
    images: ["/products/cookware1.jpg"],
    category: "Home & Kitchen",
    subcategory: "Kitchen",
    type: "Cookware",
    seller: "Kitchen King",
    sellerId: "s9",
    rating: 4.5,
    reviews: 456,
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller"]
  },
  {
    id: "p10",
    name: "Cotton Bedsheet Set",
    description: "King size cotton bedsheet with 2 pillow covers. 300 thread count.",
    price: 599,
    originalPrice: 1499,
    discount: 60,
    images: ["/products/bedsheet1.jpg"],
    category: "Home & Kitchen",
    subcategory: "Bedding",
    type: "Bedsheets",
    seller: "Home Comfort",
    sellerId: "s10",
    rating: 4.3,
    reviews: 789,
    colors: ["Blue", "Pink", "Green", "White"],
    inStock: true,
    freeDelivery: true,
    tags: ["trending"]
  },
  // Beauty & Health
  {
    id: "p11",
    name: "Matte Lipstick Set",
    description: "Set of 6 matte finish lipsticks in trending shades. Long-lasting formula.",
    price: 349,
    originalPrice: 999,
    discount: 65,
    images: ["/products/lipstick1.jpg"],
    category: "Beauty & Health",
    subcategory: "Makeup",
    type: "Lipsticks",
    seller: "Beauty Box",
    sellerId: "s11",
    rating: 4.1,
    reviews: 567,
    inStock: true,
    freeDelivery: false,
    tags: ["trending", "bestseller"]
  },
  {
    id: "p12",
    name: "Vitamin C Face Serum",
    description: "Brightening face serum with 20% Vitamin C. For glowing and healthy skin.",
    price: 299,
    originalPrice: 799,
    discount: 63,
    images: ["/products/serum1.jpg"],
    category: "Beauty & Health",
    subcategory: "Skincare",
    type: "Serums",
    seller: "Glow Naturals",
    sellerId: "s12",
    rating: 4.4,
    reviews: 890,
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller"]
  },
  // Jewellery
  {
    id: "p13",
    name: "Gold Plated Jhumka Earrings",
    description: "Traditional gold plated jhumka earrings with pearl drops. Perfect for ethnic wear.",
    price: 199,
    originalPrice: 599,
    discount: 67,
    images: ["/products/jhumka1.jpg"],
    category: "Jewellery & Accessories",
    subcategory: "Earrings",
    type: "Jhumkas",
    seller: "Jewel Box",
    sellerId: "s13",
    rating: 4.2,
    reviews: 345,
    inStock: true,
    freeDelivery: false,
    tags: ["trending", "ethnic"]
  },
  {
    id: "p14",
    name: "Oxidized Silver Necklace Set",
    description: "Oxidized silver necklace set with matching earrings. Tribal inspired design.",
    price: 349,
    originalPrice: 899,
    discount: 61,
    images: ["/products/necklace1.jpg"],
    category: "Jewellery & Accessories",
    subcategory: "Necklaces",
    type: "Choker",
    seller: "Silver Shine",
    sellerId: "s14",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller", "boho"]
  },
  // Bags & Footwear
  {
    id: "p15",
    name: "Women's Sling Bag",
    description: "Stylish faux leather sling bag with adjustable strap. Multiple compartments.",
    price: 399,
    originalPrice: 999,
    discount: 60,
    images: ["/products/bag1.jpg"],
    category: "Bags & Footwear",
    subcategory: "Women Bags",
    type: "Sling Bags",
    seller: "Bag Station",
    sellerId: "s15",
    rating: 4.1,
    reviews: 456,
    colors: ["Black", "Brown", "Tan"],
    inStock: true,
    freeDelivery: true,
    tags: ["trending"]
  },
  {
    id: "p16",
    name: "Men's Running Shoes",
    description: "Lightweight running shoes with memory foam insole. Breathable mesh upper.",
    price: 699,
    originalPrice: 1999,
    discount: 65,
    images: ["/products/shoes1.jpg"],
    category: "Bags & Footwear",
    subcategory: "Men Footwear",
    type: "Sports Shoes",
    seller: "Sports Hub",
    sellerId: "s16",
    rating: 4.3,
    reviews: 789,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "Blue", "Red"],
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller", "sports"]
  },
  // Kids
  {
    id: "p17",
    name: "Girls Party Dress",
    description: "Beautiful party dress for girls with sequin detailing. Perfect for special occasions.",
    price: 549,
    originalPrice: 1299,
    discount: 58,
    images: ["/products/dress1.jpg"],
    category: "Kids & Toys",
    subcategory: "Girls Clothing",
    type: "Dresses",
    seller: "Kids Corner",
    sellerId: "s17",
    rating: 4.4,
    reviews: 234,
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Pink", "White", "Purple"],
    inStock: true,
    freeDelivery: true,
    tags: ["party-wear"]
  },
  {
    id: "p18",
    name: "Educational Building Blocks",
    description: "100-piece building blocks set for creative play. Safe and non-toxic materials.",
    price: 399,
    originalPrice: 999,
    discount: 60,
    images: ["/products/toy1.jpg"],
    category: "Kids & Toys",
    subcategory: "Toys",
    type: "Educational Toys",
    seller: "Toy Land",
    sellerId: "s18",
    rating: 4.6,
    reviews: 567,
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller", "educational"]
  },
  // Women Western
  {
    id: "p19",
    name: "Casual Crop Top",
    description: "Trendy crop top with tie-up detail. Perfect for summer outings.",
    price: 299,
    originalPrice: 699,
    discount: 57,
    images: ["/products/croptop1.jpg"],
    category: "Women Western",
    subcategory: "Tops",
    type: "Crop Tops",
    seller: "Western Wear",
    sellerId: "s19",
    rating: 4.0,
    reviews: 345,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "White", "Yellow"],
    inStock: true,
    freeDelivery: false,
    tags: ["trending", "summer"]
  },
  {
    id: "p20",
    name: "High Waist Skinny Jeans",
    description: "Stretchable high waist skinny jeans. Comfortable fit for all-day wear.",
    price: 599,
    originalPrice: 1499,
    discount: 60,
    images: ["/products/jeans1.jpg"],
    category: "Women Western",
    subcategory: "Jeans",
    type: "Skinny Jeans",
    seller: "Denim World",
    sellerId: "s20",
    rating: 4.2,
    reviews: 678,
    sizes: ["26", "28", "30", "32", "34"],
    colors: ["Blue", "Black", "Grey"],
    inStock: true,
    freeDelivery: true,
    tags: ["bestseller"]
  }
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category)
}

export function getProductsBySubcategory(category: string, subcategory: string): Product[] {
  return products.filter(p => p.category === category && p.subcategory === subcategory)
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.tags.some(t => t.toLowerCase().includes(lowerQuery))
  )
}

// Category to image mapping using placeholder images
const categoryImages: Record<string, string> = {
  "Women Ethnic": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
  "Women Western": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop",
  "Men": "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop",
  "Electronics": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop",
  "Home & Kitchen": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=500&fit=crop",
  "Beauty & Health": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop",
  "Jewellery & Accessories": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop",
  "Bags & Footwear": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop",
  "Kids & Toys": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=500&fit=crop"
}

// Product-specific images by subcategory
const subcategoryImages: Record<string, string> = {
  "Sarees": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop",
  "Kurtis": "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop",
  "T-Shirts": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
  "Audio": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=500&fit=crop",
  "Accessories": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=500&fit=crop",
  "Kitchen": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=500&fit=crop",
  "Bedding": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=500&fit=crop",
  "Makeup": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop",
  "Skincare": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=500&fit=crop",
  "Earrings": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop",
  "Necklaces": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop",
  "Women Bags": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop",
  "Men Footwear": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop",
  "Girls Clothing": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=500&fit=crop",
  "Toys": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=500&fit=crop",
  "Tops": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop",
  "Jeans": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop"
}

// Fallback placeholder
const fallbackImage = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop"

export function getProductImage(product: Product): string {
  // First check for subcategory-specific image
  if (subcategoryImages[product.subcategory]) {
    return subcategoryImages[product.subcategory]
  }
  // Then check for category image
  if (categoryImages[product.category]) {
    return categoryImages[product.category]
  }
  // Fallback
  return fallbackImage
}
