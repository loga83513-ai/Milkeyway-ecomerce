"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface FloatingOutlineInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export function FloatingOutlineInput({
  label,
  type = "text",
  className,
  value,
  ...props
}: FloatingOutlineInputProps) {
  const [focused, setFocused] = React.useState(false)

  const isActive = focused || value

  return (
    <div className={cn("relative w-full", className)}>

      {/* FIELDSET */}
      <fieldset
        className={cn(
          "border rounded-md px-3 pb-2 transition-all",
          focused ? "border-blue-500" : "border-gray-400"
        )}
      >

        {/* 🔥 LEGEND ONLY WHEN ACTIVE (THIS FIXES YOUR ISSUE) */}
        {isActive && (
          <legend className="px-1 text-xs text-blue-500">
            {label}
          </legend>
        )}

        {/* INPUT */}
        <input
          type={type}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "w-full outline-none pt-2 text-sm bg-transparent",
            className
          )}
          {...props}
        />
      </fieldset>

      {/* CENTER LABEL */}
      {!isActive && (
        <label className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm pointer-events-none">
          {label}
        </label>
      )}
    </div>
  )
}