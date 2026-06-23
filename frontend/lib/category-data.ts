export interface CategoryItem {
  name: string
  items: string[]
}

export interface Category {
  name: string
  slug: string
  image: string
  children: CategoryItem[]
}

export const categories: Category[] = [
  {
    name: "Women Ethnic",
    slug: "women-ethnic",
    image: "/categories/women-ethnic.jpg",
    children: [
      {
        name: "Sarees",
        items: ["All Sarees", "Georgette Sarees", "Cotton Sarees", "Silk Sarees", "Banarasi Sarees", "Chiffon Sarees"]
      },
      {
        name: "Kurtis",
        items: ["Anarkali Kurtis", "Cotton Kurtis", "Long Kurtis", "Short Kurtis", "Rayon Kurtis"]
      },
      {
        name: "Kurta Sets",
        items: ["Palazzo Sets", "Cotton Sets", "Rayon Sets", "Printed Sets"]
      },
      {
        name: "Dupatta Sets",
        items: ["Cotton Sets", "Rayon Sets", "Silk Sets"]
      },
      {
        name: "Lehengas",
        items: ["Trending", "Bridal", "Party Wear", "Designer"]
      },
      {
        name: "Blouses",
        items: ["Trending Blouses", "Designer Blouses", "Ready Made"]
      }
    ]
  },
  {
    name: "Women Western",
    slug: "women-western",
    image: "/categories/women-western.jpg",
    children: [
      {
        name: "Tops",
        items: ["Casual Tops", "Crop Tops", "Tank Tops", "Formal Tops"]
      },
      {
        name: "Dresses",
        items: ["Maxi Dresses", "Mini Dresses", "Party Dresses", "Casual Dresses"]
      },
      {
        name: "Jeans",
        items: ["Skinny Jeans", "Straight Jeans", "Wide Leg", "High Waist"]
      },
      {
        name: "T-Shirts",
        items: ["Printed T-Shirts", "Plain T-Shirts", "Graphic Tees"]
      },
      {
        name: "Pants",
        items: ["Trousers", "Palazzos", "Culottes", "Jeggings"]
      }
    ]
  },
  {
    name: "Men",
    slug: "men",
    image: "/categories/men.jpg",
    children: [
      {
        name: "T-Shirts",
        items: ["Round Neck", "Polo T-Shirts", "V-Neck", "Printed"]
      },
      {
        name: "Shirts",
        items: ["Formal Shirts", "Casual Shirts", "Denim Shirts", "Printed Shirts"]
      },
      {
        name: "Jeans",
        items: ["Slim Fit", "Regular Fit", "Skinny", "Bootcut"]
      },
      {
        name: "Trousers",
        items: ["Formal", "Casual", "Chinos", "Track Pants"]
      },
      {
        name: "Ethnic Wear",
        items: ["Kurtas", "Kurta Sets", "Sherwanis", "Nehru Jackets"]
      }
    ]
  },
  {
    name: "Kids & Toys",
    slug: "kids-toys",
    image: "/categories/kids.jpg",
    children: [
      {
        name: "Boys Clothing",
        items: ["T-Shirts", "Shirts", "Jeans", "Shorts", "Ethnic Wear"]
      },
      {
        name: "Girls Clothing",
        items: ["Dresses", "Tops", "Lehengas", "Kurta Sets"]
      },
      {
        name: "Toys",
        items: ["Educational Toys", "Action Figures", "Dolls", "Board Games"]
      },
      {
        name: "Baby Care",
        items: ["Baby Clothes", "Diapers", "Feeding", "Bath & Skin"]
      }
    ]
  },
  {
    name: "Home & Kitchen",
    slug: "home-kitchen",
    image: "/categories/home.jpg",
    children: [
      {
        name: "Kitchen",
        items: ["Cookware", "Storage", "Utensils", "Appliances"]
      },
      {
        name: "Home Decor",
        items: ["Wall Art", "Clocks", "Vases", "Photo Frames"]
      },
      {
        name: "Bedding",
        items: ["Bedsheets", "Pillows", "Blankets", "Mattress Protectors"]
      },
      {
        name: "Bathroom",
        items: ["Towels", "Bath Mats", "Organizers", "Accessories"]
      }
    ]
  },
  {
    name: "Beauty & Health",
    slug: "beauty-health",
    image: "/categories/beauty.jpg",
    children: [
      {
        name: "Makeup",
        items: ["Lipsticks", "Foundation", "Eye Makeup", "Nail Polish"]
      },
      {
        name: "Skincare",
        items: ["Face Wash", "Moisturizers", "Serums", "Sunscreen"]
      },
      {
        name: "Hair Care",
        items: ["Shampoo", "Conditioner", "Hair Oil", "Hair Serum"]
      },
      {
        name: "Health",
        items: ["Vitamins", "Supplements", "First Aid", "Personal Care"]
      }
    ]
  },
  {
    name: "Jewellery & Accessories",
    slug: "jewellery-accessories",
    image: "/categories/jewellery.jpg",
    children: [
      {
        name: "Earrings",
        items: ["Studs", "Jhumkas", "Hoops", "Drops"]
      },
      {
        name: "Necklaces",
        items: ["Pendant", "Choker", "Long Chains", "Mangalsutra"]
      },
      {
        name: "Bangles",
        items: ["Gold Plated", "Silver", "Thread Bangles", "Stone Bangles"]
      },
      {
        name: "Watches",
        items: ["Analog", "Digital", "Smart Watches", "Fashion Watches"]
      }
    ]
  },
  {
    name: "Bags & Footwear",
    slug: "bags-footwear",
    image: "/categories/bags.jpg",
    children: [
      {
        name: "Women Bags",
        items: ["Handbags", "Clutches", "Sling Bags", "Tote Bags"]
      },
      {
        name: "Men Bags",
        items: ["Backpacks", "Laptop Bags", "Wallets", "Messenger Bags"]
      },
      {
        name: "Women Footwear",
        items: ["Heels", "Flats", "Sandals", "Sneakers"]
      },
      {
        name: "Men Footwear",
        items: ["Formal Shoes", "Casual Shoes", "Sports Shoes", "Sandals"]
      }
    ]
  },
  {
    name: "Electronics",
    slug: "electronics",
    image: "/categories/electronics.jpg",
    children: [
      {
        name: "Mobiles",
        items: ["Smartphones", "Feature Phones", "Refurbished"]
      },
      {
        name: "Accessories",
        items: ["Chargers", "Earphones", "Power Banks", "Phone Cases"]
      },
      {
        name: "Laptops",
        items: ["Gaming Laptops", "Office Laptops", "Budget Laptops"]
      },
      {
        name: "Audio",
        items: ["Speakers", "Headphones", "TWS Earbuds", "Soundbars"]
      }
    ]
  }
]
