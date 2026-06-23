"use client"

import { useRef } from "react"

export default function OTPInput({ value, setValue }: any) {
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (val: string, index: number) => {
    if (!/^[0-9]?$/.test(val)) return

    const newValue = value.split("")
    newValue[index] = val
    setValue(newValue.join(""))

    if (val && index < 3) {
      inputs.current[index + 1]?.focus()
    }
  }

  return (
    <div className="flex gap-3 justify-center">
      {[0, 1, 2, 3].map((i) => (
        <input
          key={i}
          maxLength={1}
          value={value[i] || ""}
          onChange={(e) => handleChange(e.target.value, i)}
          ref={(el) => {
            inputs.current[i] = el
          }}
          className="w-12 h-12 text-center border rounded-md text-lg focus:border-blue-500 outline-none"
        />
      ))}
    </div>
  )
}