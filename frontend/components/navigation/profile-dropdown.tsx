"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Package,
  Trash2,
  LogOut,
  ChevronDown,
  LogIn,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logoutUser, deleteUserAccount } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setIsOpen(false);
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to delete your account?")) {
      deleteUserAccount();
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* 🔹 BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium"
      >
        {/* <img
          src="https://i.pravatar.cc/100"
          className="w-8 h-8 rounded-full"
        /> */}
        {/* NEW CODE ADD THIS */}
<div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
  {user?.username?.charAt(0).toUpperCase() || "G"}
</div>

        <span className="hidden sm:inline">
          {user ? user.username : "Login"}
        </span>

        <ChevronDown
          className={`h-4 w-4 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* 🔽 DROPDOWN */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-[9999]">

          {/* ✅ SHOW ONLY AFTER LOGIN */}
          {user && (
            <div className="p-4 border-b">
              <div className="flex items-center gap-3">
               {/* NEW CODE ADD THIS */}
<div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
  {user?.username?.charAt(0).toUpperCase() || "G"}
</div>
                <div>
                  <p className="font-semibold">
                    Hello, {user.username}
                  </p>

                  <p className="text-sm text-blue-600">
                    Ref ID: {user.ref_id}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    +91 {user.phone}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 🔹 MENU */}
          <div className="py-2">

            {/* ❌ HIDE THIS BEFORE LOGIN */}
            {user && (
              <Link
                href="/user/dashboard"
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                <User className="h-4 w-4" />
                My Account
              </Link>
            )}

            {/* ❌ HIDE BEFORE LOGIN */}
            {user && (
              <Link
                href="/orders"
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                <Package className="h-4 w-4" />
                My Orders
              </Link>
            )}

            {/* ✅ SHOW ONLY BEFORE LOGIN */}
            {!user && (
              <>
                <Link
                  href="/login"
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>

                <Link
                  href="/register"
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  <UserPlus className="h-4 w-4" />
                  Sign Up
                </Link>
              </>
            )}

            {/* ✅ AFTER LOGIN */}
            {user && (
              <>
                <button
                  onClick={handleDeleteAccount}
                  className="flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-gray-100 w-full text-left"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Account
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 w-full text-left"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}