"use client";

import {
  Menu,
  CreditCard,
  ShoppingBag,
  Wallet,
  Headphones,
  LogOut,
  ChevronDown,
   ShoppingCart,
  BookOpen,
  IndianRupee,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSidebar } from "../../contexts/SidebarContext";
import { ProfileDropdown } from "@/components/navigation/profile-dropdown";

export default function Sidebar() {
  const { collapsed, setCollapsed } = useSidebar();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // ✅ NEW (mobile control)
  const [mobileOpen, setMobileOpen] = useState(false);

  const router = useRouter();

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  const handleNavigation = (
    parent: string,
    tabs: any[],
    active: string,
    path: string
  ) => {
    localStorage.setItem(
      "activeTab",
      JSON.stringify({ parent, tabs, active })
    );
    setMobileOpen(false); // ✅ mobile close after click
    router.push(path);
  };
  

  const accountTabs = [
    { name: "Profile", path: "/user/dashboard/accounts/profile" },
    { name: "Manage Address", path: "/user/dashboard/accounts/address" },
    { name: "Bank Details", path: "/user/dashboard/accounts/payment" },
    { name: "UPI Details", path: "/user/dashboard/accounts/upi" },
  ];
  

  const genealogyTabs = [
    { name: "My Direct", path: "/user/dashboard/genealogy/my-direct" },
    { name: "My Team", path: "/user/dashboard/genealogy/my-team" },
  ];

  const orderTabs = [
    { name: "Pending", path: "/user/dashboard/orders/pending" },
    { name: "Completed", path: "/user/dashboard/orders/completed" },
    // { name: "Returns", path: "/user/dashboard/orders/returns" },
  ];

  const transactionTabs = [
    { name: "Fund Request", path: "/user/dashboard/transaction/fund-request" },
    { name: "Fund Transfer", path: "/user/dashboard/transaction/transfer" },
{ name: "Internal Transfer", path: "/user/dashboard/transaction/vouchers" },
  ];
  const IncomeTabs = [
    // { name: "Sponcer Income", path: "/user/dashboard/transaction/wallet-request" },
    // { name: "Pair Income", path: "/user/dashboard/transaction/fund-request" },
    { name: "Purchase Income", path: "/user/dashboard/payout/activation-pair" },
  { name: "Repurchase Income", path: "/user/dashboard/payout/purchase-pair" },
  { name: "Rewards", path: "/user/transactions/vouchers" },
  ];
  const PayoutTabs = [
    { name: "Withdraw", path: "/user/dashboard/payout/withdraw" },
    
// { name: "Send History", path: "/user/dashboard/payout/send-history" },
// { name: "Receive History", path: "/user/dashboard/payout/receive-history" },
    { name: "Pending Payout", path: "/user/dashboard/payout/pending-payout" },
    { name: "Completed payout", path: "/user/dashboard/payout/completed-payout" },
    
  ];

  const supportTabs = [
    { name: "Create Ticket", path: "/user/dashboard/support/create" },
    { name: "View Tickets", path: "/user/dashboard/support/view" },
  ];

  const menuItem =
    "flex items-center justify-between px-3 py-2 rounded hover:bg-[#9f2089] hover:text-white transition cursor-pointer";

  const subItem =
    "flex items-center gap-3 px-3 py-2 rounded hover:bg-[#9f2089] hover:text-white ml-4 cursor-pointer";

  return (
    <>
      {/* 🔥 MOBILE TOP BAR (☰ மட்டும்) */}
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
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}  /* mobile */

          md:translate-x-0   /* desktop always visible */
          ${collapsed ? "md:w-20" : "md:w-64"}  /* desktop collapse */

          w-64   /* ✅ mobile full width fixed */
        `}
      >
        {/* HEADER */}
       {/* HEADER */}
<div className="flex justify-between items-center p-4 border-b">

  <img
    src="/logo.png"
    alt="MilkyWay Logo"
    className={`
      h-10 w-auto object-contain transition-all duration-300
      ${collapsed ? "md:hidden" : "block"}
      block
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
       <div className="p-3 space-y-4 text-sm overflow-y-auto mt-14 md:mt-0">
          {/* DASHBOARD */}
<div>
  <div
    onClick={() => router.push("/user/dashboard")}
    className={menuItem}
  >
    <div className="flex items-center gap-3">
      <Menu size={18} />
      {!collapsed && "Dashboard"}
    </div>
  </div>
</div>
<div>
  <div
    onClick={() => router.push("/")}
    className={menuItem}
  >
    <div className="flex items-center gap-3">
      <ShoppingCart size={18} />
      {!collapsed && "Go To Home"}
    </div>
  </div>
</div>

          {/* ACCOUNT SETTINGS */}
         <div>
  <div onClick={() => toggleMenu("accounts")} className={menuItem}>
    <div className="flex items-center gap-3">
      < CreditCard size={18} />
      {!collapsed && "Accounts"}
    </div>
    {!collapsed && <ChevronDown size={16} />}
  </div>

  {!collapsed && openMenu === "accounts" && (
    <div className="mt-1 space-y-1">
      {accountTabs.map((tab) => (
        <div
          key={tab.name}
          onClick={() =>
            handleNavigation("Accounts", accountTabs, tab.name, tab.path)
          }
          className={subItem}
        >
          {tab.name}
        </div>
      ))}
    </div>
  )}
</div>

          {/* GENEALOGY */}
          <div>
            <div onClick={() => toggleMenu("genealogy")} className={menuItem}>
              <div className="flex items-center gap-3">
                <BookOpen size={18} />
                {!collapsed && "Genealogy"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "genealogy" && (
              <div className="mt-1 space-y-1">
                {genealogyTabs.map((tab) => (
                  <div
                    key={tab.name}
                    onClick={() =>
                      handleNavigation("Genealogy", genealogyTabs, tab.name, tab.path)
                    }
                    className={subItem}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ORDERS */}
          <div>
            <div onClick={() => toggleMenu("orders")} className={menuItem}>
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} />
                {!collapsed && "Orders"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "orders" && (
              <div className="mt-1 space-y-1">
                {orderTabs.map((tab) => (
                  <div
                    key={tab.name}
                    onClick={() =>
                      handleNavigation("Orders", orderTabs, tab.name, tab.path)
                    }
                    className={subItem}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            )}
          </div>




          {/* Transaction */}
          <div>
            <div onClick={() => toggleMenu("transactions")} className={menuItem}>
              <div className="flex items-center gap-3">
                <Wallet size={18} />
                {!collapsed && "Transactions"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "transactions" && (
              <div className="mt-1 space-y-1">
                {transactionTabs.map((tab) => (
                  <div
                    key={tab.name}
                    onClick={() =>
                      handleNavigation("Transactions", transactionTabs, tab.name, tab.path)
                    }
                    className={subItem}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            )}
          </div>


          {/* Income */}
          <div>
            <div onClick={() => toggleMenu("income")} className={menuItem}>
              <div className="flex items-center gap-3">
                <Wallet size={18} />
                {!collapsed && "Income"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "income" && (
              <div className="mt-1 space-y-1">
                {IncomeTabs.map((tab) => (
                  <div
                    key={tab.name}
                    onClick={() =>
                      handleNavigation("Income", IncomeTabs, tab.name, tab.path)
                    }
                    className={subItem}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            )}
          </div>
          

          {/* Payout */}

          <div>
            <div onClick={() => toggleMenu("payout")} className={menuItem}>
              <div className="flex items-center gap-3">
                <IndianRupee size={18} />
                {!collapsed && "Payout"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "payout" && (
              <div className="mt-1 space-y-1">
                {PayoutTabs.map((tab) => (
                  <div
                    key={tab.name}
                    onClick={() =>
                      handleNavigation("Payout", PayoutTabs, tab.name, tab.path)
                    }
                    className={subItem}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            )}
          </div>


          

          {/* SUPPORT */}
          <div>
            <div onClick={() => toggleMenu("support")} className={menuItem}>
              <div className="flex items-center gap-3">
                <Headphones size={18} />
                {!collapsed && "Support"}
              </div>
              {!collapsed && <ChevronDown size={16} />}
            </div>

            {!collapsed && openMenu === "support" && (
              <div className="mt-1 space-y-1">
                {supportTabs.map((tab) => (
                  <div
                    key={tab.name}
                    onClick={() =>
                      handleNavigation("Support", supportTabs, tab.name, tab.path)
                    }
                    className={subItem}
                  >
                    {tab.name}
                  </div>
                ))}
              </div>
            )}
            
          </div>

          {/* LOGOUT */}
          <button onClick={handleLogout} className={menuItem + " w-full"}>
            <div className="flex items-center gap-3">
              <LogOut size={18} />
              {!collapsed && "Logout"}
            </div>
          </button>
        </div>
      </div>

      {/* 🔥 BACKDROP */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}