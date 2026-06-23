"use client";

import {
  Menu,
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Plus,
  List,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useSidebar } from "@/contexts/SidebarContext";

export function SellerSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { seller, logoutSeller } = useAuth();

  const { collapsed, setCollapsed } = useSidebar();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // ✅ ACTIVE FIX (IMPORTANT)
  const isActive = (path: string) => {
    if (path === "/seller/dashboard") {
      return pathname === "/seller/dashboard";
    }
    return pathname.startsWith(path);
  };

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // ✅ AUTO OPEN DROPDOWN
  useEffect(() => {
    if (pathname.startsWith("/seller/products")) {
      setOpenMenu("Products");
    }
  }, [pathname]);

  const menuItem =
    "flex items-center justify-between px-3 py-2 rounded hover:bg-[#9f2089] hover:text-white transition cursor-pointer";

  const subItem =
    "flex items-center gap-3 px-3 py-2 rounded hover:bg-[#9f2089] hover:text-white ml-4 cursor-pointer";

  return (
    <>
      {/* 🔥 MOBILE TOP BAR */}
      <div className="fixed top-0 left-0 w-full h-14 bg-white border-b flex items-center px-4 z-50 md:hidden">
        <button onClick={() => setMobileOpen(true)}>
          <Menu />
        </button>
      </div>

      {/* 🔥 SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 h-screen bg-white border-r transition-all duration-300 z-50

          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0

          ${collapsed ? "md:w-20" : "md:w-64"}
          w-64
        `}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold text-[#9f2089]">ShopHub</h1>
              <span className="text-xs bg-[#9f2089]/10 text-[#9f2089] px-2 py-0.5 rounded">
                Seller
              </span>
            </div>
          )}

          <button
            onClick={() =>
              window.innerWidth < 768
                ? setMobileOpen(false)
                : setCollapsed(!collapsed)
            }
          >
            <Menu />
          </button>
        </div>

        {/* SELLER INFO */}
        {seller && !collapsed && (
          <div className="p-4 border-b">
            <p className="font-semibold">{seller.shopName}</p>
            <p className="text-sm text-gray-500">{seller.name}</p>
          </div>
        )}

        {/* MENU */}
        <div className="p-3 space-y-4 text-sm overflow-y-auto mt-14 md:mt-0">

          {/* DASHBOARD */}
          <div
            onClick={() => {
              router.push("/seller/dashboard");
              setMobileOpen(false);
            }}
            className={`${menuItem} ${
              isActive("/seller/dashboard") ? "bg-[#9f2089] text-white" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <LayoutDashboard size={18} />
              {!collapsed && "Dashboard"}
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            <div
              onClick={() => toggleMenu("Products")}
              className={menuItem}
            >
              <div className="flex items-center gap-3">
                <Package size={18} />
                {!collapsed && "Products"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "Products" && (
              <div className="mt-1 space-y-1">
                <div
                  onClick={() => {
                    router.push("/seller/products");
                    setMobileOpen(false);
                  }}
                  className={`${subItem} ${
                    isActive("/seller/products") ? "bg-[#9f2089] text-white" : ""
                  }`}
                >
                  <List size={16} />
                  All Products
                </div>

                <div
                  onClick={() => {
                    router.push("/seller/products/add");
                    setMobileOpen(false);
                  }}
                  className={`${subItem} ${
                    pathname === "/seller/products/add"
                      ? "bg-[#9f2089] text-white"
                      : ""
                  }`}
                >
                  <Plus size={16} />
                  Add Product
                </div>
              </div>
            )}
          </div>

          {/* ORDERS */}
          <div
            onClick={() => {
              router.push("/seller/orders");
              setMobileOpen(false);
            }}
            className={`${menuItem} ${
              isActive("/seller/orders") ? "bg-[#9f2089] text-white" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingCart size={18} />
              {!collapsed && "Orders"}
            </div>
          </div>

          {/* ANALYTICS */}
          <div
            onClick={() => {
              router.push("/seller/analytics");
              setMobileOpen(false);
            }}
            className={`${menuItem} ${
              isActive("/seller/analytics") ? "bg-[#9f2089] text-white" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <BarChart3 size={18} />
              {!collapsed && "Analytics"}
            </div>
          </div>

          {/* SETTINGS */}
          <div
            onClick={() => {
              router.push("/seller/settings");
              setMobileOpen(false);
            }}
            className={`${menuItem} ${
              isActive("/seller/settings") ? "bg-[#9f2089] text-white" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <Settings size={18} />
              {!collapsed && "Settings"}
            </div>
          </div>

          {/* LOGOUT */}
          <button
            onClick={() => {
              logoutSeller();
              router.push("/seller/login");
            }}
            className={menuItem + " w-full"}
          >
            <div className="flex items-center gap-3">
              <LogOut size={18} />
              {!collapsed && "Logout"}
            </div>
          </button>
        </div>
      </div>

      {/* BACKDROP */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}