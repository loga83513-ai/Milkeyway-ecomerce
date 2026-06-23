"use client";

import {
  Menu,
  LogOut,
  ChevronDown,
  LucideIcon
} from "lucide-react";
import Link from "next/link";
import { useEffect } from "react"; // 🔥 top import la add pannirukanum
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useSidebar } from "@/contexts/SidebarContext";
import { ProfileDropdown } from "@/components/navigation/profile-dropdown";
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ShoppingCart,
  BarChart3,
  Shield,
   Layers  
} from "lucide-react";

type MenuItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  submenu?: {
    title: string;
    href: string;
  }[];
};


const menuItems: MenuItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },

  {
    title: "Company",   // ✅ renamed
    href: "/admin/company",
    icon: Package,
    submenu: [
      
      { title: "Bank Details", href: "/admin/company/bank" },
      { title: "Upload News", href: "/admin/company/news/add" },
{ title: "News History", href: "/admin/company/news/list" },
        { title: "Set PV Rate", href: "/admin/company/pv-amount" },
        { title: "Set Prefix", href: "/admin/company/Prefix" },
      //   {
      //   title: "Set Hits",
      //   href: "/admin/company/hit" // ✅ correct path
      // },
      { title: "Settings", href: "/admin/company" },
        { title: "Ceiling Limit", href: "/admin/company/ceiling-limit" },
        { title: "Pair Control", href: "/admin/company/pair-control" }
    ]
  },
  {
      title: "Users",
      href: "/admin/users",icon:Package
    },
  

  
  {
  title: "Category",
  href: "/admin/categories",
  icon: Package,
  submenu: [
    { title: "Add Category", href: "/admin/categories/add" },
    { title: "Add Subcategory", href: "/admin/categories/add-sub" },
    // { title: "Category List", href: "/admin/categories/list" },
    // { title: "Subcategory List", href: "/admin/categories/sub-list" },
  ]
},
  { title: "Products", href: "/admin/products", icon: Package },
   { title: "Orders", href: "/admin/orders", icon: ShoppingCart },
   { title: "Sellers", href: "/admin/sellers", icon: Store },
   // ✅ ADD THIS BLOCK

{
  title: "Transactions",
  href: "/admin/transactions",
  icon: Package,
  submenu: [
    { title: "Fund Request List", href: "/admin/transactions/fund-requests" },
    { title: "Fund Transfer List", href: "/admin/transactions/fund-history" },
    { title: "Internal Transfer List", href: "/admin/transactions/internal-transfers" },
  ]
},
 
  {
  title: "Payout",
  href: "/admin/user",
  icon: Package,
  submenu: [
    {
      title: "Purchase Pair",
      href: "/admin/user/activation-pair"
    },
    {
      title: "Repurchase Pair",
      href: "/admin/user/purchase-pair"
    },
    
    {
      title: "Payout requests",
      href:"/admin/user/withdraw-history"
    }
  ]
},
  { title: "Tickets", href: "/admin/tickets", icon: Store },
  // { title: "Reports", href: "/admin/reports", icon: BarChart3 },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, logoutAdmin } = useAuth();

  const { collapsed, setCollapsed } = useSidebar();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  useEffect(() => {
  const activeMenu = menuItems.find((item) =>
    item.submenu?.some((sub) => pathname.startsWith(sub.href))
  );

  if (activeMenu) {
    setOpenMenu(activeMenu.title);
  }
}, [pathname]);

  const menuItemStyle =
    "flex items-center gap-3 px-3 py-2 rounded hover:bg-[#9f2089] hover:text-white transition cursor-pointer";

  return (
    <>
      {/* 🔥 MOBILE TOP BAR */}
<div className="fixed top-0 left-0 w-full h-14 bg-white border-b flex items-center justify-between px-4 z-[9999] md:hidden">

  {/* LEFT - MENU + LOGO */}
  <div className="flex items-center gap-3">
    <button onClick={() => setMobileOpen(true)}>
      <Menu />
    </button>

    <img
      src="/logo.png"
      alt="Logo"
      className="h-9 w-auto object-contain"
    />
  </div>
  {/* RIGHT - PROFILE */}
  <ProfileDropdown />

  

</div>

      {/* 🔥 SIDEBAR */}
      <div
        className={`
           fixed top-0 left-0 h-screen bg-white border-r transition-all duration-300 z-[999] shadow-xl

          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0

          ${collapsed ? "md:w-20" : "md:w-64"}
          w-64
        `}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <img
  src="/logo.png"
  alt="Logo"
  className={`
    transition-all duration-300 object-contain
    ${collapsed ? "h-8 w-8" : "h-10 w-auto"}
  `}
/>
         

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

        {/* ADMIN INFO */}
        {/* {admin && !collapsed && (
          <div className="p-4 border-b">
            <p className="font-semibold">{admin.name}</p>
            <p className="text-sm text-gray-500">{admin.email}</p>
          </div>
        )} */}

        {/* MENU */}
        <div className="p-3 space-y-2 text-sm overflow-y-auto mt-14 md:mt-0">
          {menuItems.map((item) => {
  const Icon = item.icon;
const isActive = pathname === item.href;

  return (
    <div key={item.title}>
      
      {/* MAIN MENU */}
      <div
        className={`${menuItemStyle} ${
          isActive ? "bg-[#9f2089] text-white" : "text-gray-700"
        }`}
        onClick={() => {
          if (item.submenu) {
            setOpenMenu(openMenu === item.title ? null : item.title);
          } else {
            router.push(item.href);
          }
        }}
      >
        <Icon size={18} />
        {!collapsed && item.title}

        {item.submenu && !collapsed && (
          <ChevronDown
            size={16}
            className={`ml-auto ${
              openMenu === item.title ? "rotate-180" : ""
            }`}
          />
        )}
      </div>

      {/* SUBMENU */}
      {item.submenu && openMenu === item.title && !collapsed && (
        <div className="ml-6 space-y-1 transition-all duration-300">
         {item.submenu.map((sub) => (
  <div
    key={sub.href}
    onClick={() => {
      setMobileOpen(false); // 🔥 mobile close
      router.push(sub.href);
    }}
    className={`px-3 py-2 text-sm rounded ${
    pathname === sub.href
        ? "bg-[#9f2089] text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`}
  >
    {sub.title}
  </div>
))}
        </div>
      )}
    </div>
  );
})}

          {/* LOGOUT */}
          <button
            onClick={() => {
              logoutAdmin();
              router.push("/admin/login");
            }}
            className={menuItemStyle + " w-full"}
          >
            <LogOut size={18} />
            {!collapsed && "Logout"}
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