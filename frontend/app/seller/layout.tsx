"use client";

import { SidebarProvider, useSidebar } from "@/contexts/SidebarContext";
import { SellerSidebar } from "@/components/seller/seller-sidebar";

function LayoutContent({ children }: any) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex">
      <SellerSidebar />

      <div
        className={`
          flex-1 transition-all duration-300
          ${collapsed ? "md:ml-20" : "md:ml-64"}
          mt-14 md:mt-0 p-4
        `}
      >
        {children}
      </div>
    </div>
  );
}

export default function SellerLayout({ children }: any) {
  return (
    <SidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}