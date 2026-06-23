"use client";

import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function FloatingOutlineInput({
  label,
  value,
  onChange,
  readOnly,
  ...props
}: Props) {
  return (
    <div className="relative w-full">
      <input
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        placeholder=" "
        className={`peer w-full border rounded-md px-3 pt-4 pb-1.5 text-sm bg-white 
        focus:outline-none focus:ring-2 focus:ring-[#9f2089]
        ${readOnly ? "bg-gray-100 cursor-not-allowed" : ""}`}
        {...props}
      />

      <label
        className="absolute left-3 top-2 text-xs text-gray-500 transition-all
        peer-placeholder-shown:top-2.5 
        peer-placeholder-shown:text-sm 
        peer-placeholder-shown:text-gray-400
        peer-focus:top-2 
        peer-focus:text-xs 
        peer-focus:text-[#9f2089]"
      >
        {label}
      </label>
    </div>
  );
}