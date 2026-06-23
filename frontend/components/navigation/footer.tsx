import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Smartphone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#0e0e0e] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Shop Non-Stop */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-[#9f2089] mb-4">MilkyWay</h3>
            <p className="text-gray-400 text-sm mb-4">
              India&apos;s fastest-growing reselling platform for small businesses.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop by Category */}
          {/* <div>
            <h4 className="font-semibold mb-4 text-sm">SHOP BY CATEGORY</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/category/women-ethnic" className="hover:text-white">Women Ethnic</Link></li>
              <li><Link href="/category/women-western" className="hover:text-white">Women Western</Link></li>
              <li><Link href="/category/men" className="hover:text-white">Men</Link></li>
              <li><Link href="/category/kids-toys" className="hover:text-white">Kids & Toys</Link></li>
              <li><Link href="/category/home-kitchen" className="hover:text-white">Home & Kitchen</Link></li>
            </ul>
          </div> */}

          {/* Useful Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">USEFUL LINKS</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link href="/seller/login" className="hover:text-white">Become a Seller</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">CUSTOMER SERVICE</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/orders" className="hover:text-white">My Orders</Link></li>
              <li><Link href="/returns" className="hover:text-white">Return Policy</Link></li>
              <li><Link href="/shipping" className="hover:text-white">Shipping Info</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQs</Link></li>
              <li><Link href="/support" className="hover:text-white">Support</Link></li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">DOWNLOAD APP</h4>
            <div className="space-y-3">
              <a
                href="#"
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 transition-colors rounded-lg px-4 py-2"
              >
                <Smartphone className="h-6 w-6" />
                <div>
                  <p className="text-[10px] text-gray-400">GET IT ON</p>
                  <p className="text-sm font-medium">Google Play</p>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 transition-colors rounded-lg px-4 py-2"
              >
                <Smartphone className="h-6 w-6" />
                <div>
                  <p className="text-[10px] text-gray-400">DOWNLOAD ON</p>
                  <p className="text-sm font-medium">App Store</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2024 ShopHub. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/cookies" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
