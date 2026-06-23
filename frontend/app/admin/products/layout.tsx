"use client";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden bg-white">

      {/* 🔥 FULL HEIGHT CONTENT */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {children}
      </div>

    </div>
  );
}