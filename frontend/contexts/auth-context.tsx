"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface User {
  id: number   // ✅ ADD THIS
  username: string
  email: string
  phone: string
  ref_id: string
}


export interface Seller {
  id: number   // ✅ ADD THIS
  name: string
  phone: string
  email: string
  shopName: string
}

export interface Admin {
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  seller: Seller | null
  admin: Admin | null
  loginUser: (user: User) => void
  logoutUser: () => void
  loginSeller: (seller: Seller) => void
  logoutSeller: () => void
  loginAdmin: (admin: Admin) => void
  logoutAdmin: () => void
  deleteUserAccount: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [seller, setSeller] = useState<Seller | null>(null)
  const [admin, setAdmin] = useState<Admin | null>(null)

  useEffect(() => {
    // Load from localStorage on mount
    const storedUser = localStorage.getItem("user")
    const storedSeller = localStorage.getItem("seller")
    const storedAdmin = localStorage.getItem("admin")
    
    if (storedUser) setUser(JSON.parse(storedUser))
    if (storedSeller) setSeller(JSON.parse(storedSeller))
    if (storedAdmin) setAdmin(JSON.parse(storedAdmin))
  }, [])

  const loginUser = (userData: User) => {
    setUser(userData)
    localStorage.setItem("user", JSON.stringify(userData))
  }

  const logoutUser = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  const deleteUserAccount = () => {
    setUser(null)
    localStorage.removeItem("user")
    localStorage.removeItem("cart")
    localStorage.removeItem("orders")
  }

  const loginSeller = (sellerData: Seller) => {
    setSeller(sellerData)
    localStorage.setItem("seller", JSON.stringify(sellerData))
  }

  const logoutSeller = () => {
    setSeller(null)
    localStorage.removeItem("seller")
  }

  const loginAdmin = (adminData: Admin) => {
    setAdmin(adminData)
    localStorage.setItem("admin", JSON.stringify(adminData))
  }

  const logoutAdmin = () => {
    setAdmin(null)
    localStorage.removeItem("admin")
  }

  return (
    <AuthContext.Provider value={{
      user,
      seller,
      admin,
      loginUser,
      logoutUser,
      loginSeller,
      logoutSeller,
      loginAdmin,
      logoutAdmin,
      deleteUserAccount
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}