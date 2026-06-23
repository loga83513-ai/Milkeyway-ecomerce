"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { SidebarProvider, useSidebar } from "@/contexts/SidebarContext";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Toaster } from "sonner"

function LayoutContent({ children }: any) {
  const { collapsed } = useSidebar();

  return (
    <div className="flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content (🔥 SAME AS USER) */}
      <div
  className={`
    flex-1 
    min-w-0   /* 🔥 VERY IMPORTANT */
    overflow-x-auto  /* 🔥 ADD THIS */
    transition-all duration-300
    ${collapsed ? "md:ml-20" : "md:ml-64"}
    mt-14 md:mt-0
    p-4
  `}
>
        {children}
        
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { admin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/admin/login") return;

    if (!admin) {
      router.push("/admin/login");
    }
  }, [admin, router, pathname]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!admin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1a2e]">
        <div className="animate-spin h-8 w-8 border-4 border-white border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <LayoutContent>{children}
        <Toaster />
      </LayoutContent>
    </SidebarProvider>
  );
}