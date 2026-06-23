"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input"

export default function FundRequest() {
  const [mode, setMode] = useState("BANK");
  const [bank, setBank] = useState<any>(null);
  const router = useRouter();
const [upiTab, setUpiTab] = useState<"paytm" | "gpay" | "phonepe">("paytm")
  const [form, setForm] = useState({
    bank_name: "",
    amount: "",
    txn_id: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    fetchBank();
  }, []);

  const fetchBank = async () => {
    const res = await fetch("http://localhost:5000/api/admin/bank");
    const data = await res.json();
    setBank(data);
  };

  const handleSubmit = async () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  await fetch("http://localhost:5000/api/fund", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: user.id,
      payment_mode: mode,
      ...form,
    }),
  });

  alert("Request Submitted ✅");
};
  return (
  <div className="w-full p-0 pt-16 md:pt-0">

    {/* HEADER */}
    <div className="flex justify-between mb-6 pt-2 relative z-0">
      <h2 className="text-2xl font-bold text-[#9f2089] mb-6">Fund Request</h2>

      <button
        onClick={() => router.push("/user/fund-history")}
        className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm"
      >
        History
      </button>
    </div>

    {/* PAYMENT MODE */}
    <div className="flex gap-6 mb-6">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          checked={mode === "BANK"}
          onChange={() => setMode("BANK")}
        />
        Bank
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="radio"
          checked={mode === "UPI"}
          onChange={() => setMode("UPI")}
        />
        UPI
      </label>
    </div>

    {/* BANK MODE */}
    {mode === "BANK" && bank && (
      <div className="space-y-5">

        {/* ADMIN BANK */}
<div className="w-full">
  <label className="text-sm text-gray-600">
    Admin Bank Details
  </label>

  <div className="mt-3 border rounded-xl p-5 bg-gray-50 w-full md:w-1/2 space-y-2 shadow-sm">
<div className="flex justify-between">
      <span className="text-gray-600">Account No</span>
      <span className="font-semibold text-black">
        {bank.account_no}
      </span>
      </div>
    <div className="flex justify-between">
      <span className="text-gray-600">Holder Name</span>
      <span className="font-semibold text-black">
        {bank.holder_name}
      </span>
    </div>
    <div className="flex justify-between">
      <span className="text-gray-600">Bank</span>
      <span className="font-semibold text-black">
        {bank.bank_name}
      </span>
    </div>
     <div className="flex justify-between">
      <span className="text-gray-600">Bank</span>
      <span className="font-semibold text-black">
        {bank.branch_name}
      </span>
    </div>
    <div className="flex justify-between">
      <span className="text-gray-600">IFSC</span>
      <span className="font-semibold text-black">
        {bank.ifsc_code}
      </span>
    </div>

  </div>
</div>

        {/* FORM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full md:w-2/3">

          <input
            placeholder="Your Bank Name"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, bank_name: e.target.value })
            }
          />

          <input
            placeholder="Amount"
            type="number"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <input
            placeholder="Transaction ID"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, txn_id: e.target.value })
            }
          />

          <input
            type="date"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />

          <input
            type="time"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, time: e.target.value })
            }
          />

        </div>

        <button
          onClick={handleSubmit}
          className="bg-[#9f2089] text-white px-5 py-2 rounded-lg"
        >
          Submit Request
        </button>
      </div>
    )}

    {/* UPI MODE */}
    {mode === "UPI" && bank && (
  <div className="space-y-6 w-full md:w-2/3">

    {/* TAB SELECT */}
    <div className="flex gap-3">
      {["paytm", "gpay", "phonepe"].map((item) => (
        <button
          key={item}
          onClick={() => setUpiTab(item as any)}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            upiTab === item
              ? "bg-[#9f2089] text-white"
              : "bg-gray-200"
          }`}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>

    {/* DATA BOX */}
    <div className="bg-white border rounded-xl p-5 space-y-4 shadow-sm">

      {/* QR */}
      {bank[`${upiTab}_qr`] && (
        <img
          src={`http://localhost:5000/uploads/${bank[`${upiTab}_qr`]}`}
          className="w-40 border rounded-lg"
        />
      )}

      {/* UPI ID */}
      <div className="flex justify-between items-center border p-2 rounded-lg">
        <span className="text-gray-600">UPI ID</span>
        <div className="flex items-center gap-2">
          <span className="font-semibold">
            {bank[`${upiTab}_upi`]}
          </span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(bank[`${upiTab}_upi`])
            }}
            className="text-xs bg-gray-200 px-2 py-1 rounded"
          >
            Copy
          </button>
        </div>
      </div>

      {/* MOBILE */}
      <div className="flex justify-between items-center border p-2 rounded-lg">
        <span className="text-gray-600">Mobile</span>
        <div className="flex items-center gap-2">
          <span className="font-semibold">
            {bank[`${upiTab}_mobile`]}
          </span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(bank[`${upiTab}_mobile`])
            }}
            className="text-xs bg-gray-200 px-2 py-1 rounded"
          >
            Copy
          </button>
        </div>
      </div>

    </div>

    {/* FORM */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <FloatingOutlineInput
        label="Amount"
        type="number"
        value={form.amount}
        onChange={(e) =>
          setForm({ ...form, amount: e.target.value })
        }
      />

      <FloatingOutlineInput
        label="Transaction ID"
        value={form.txn_id}
        onChange={(e) =>
          setForm({ ...form, txn_id: e.target.value })
        }
      />

      <input
            type="date"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />

          <input
            type="time"
            className="w-full border-2 border-gray-300 p-3 rounded-lg font-semibold text-black focus:border-[#9f2089] focus:ring-2 focus:ring-[#9f2089]/20 outline-none transition"
            onChange={(e) =>
              setForm({ ...form, time: e.target.value })
            }
          />

    </div>

    <button
      onClick={handleSubmit}
      className="bg-[#9f2089] text-white px-5 py-2 rounded-lg"
    >
      Submit Request
    </button>

  </div>
)}
  </div>
)
}