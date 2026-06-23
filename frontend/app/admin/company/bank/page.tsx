"use client";

import { useEffect, useState } from "react";
import { Pencil, Check } from "lucide-react";
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input"

export default function MilkywayBank() {
  const [bank, setBank] = useState<any>({});
  const [isEditing, setIsEditing] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [files, setFiles] = useState<any>({});

  const [tab, setTab] = useState<"bank" | "upi">("bank");
  const [upiTab, setUpiTab] = useState<"paytm" | "gpay" | "phonepe">("paytm");

  useEffect(() => {
    fetchBank();
  }, []);

  const fetchBank = async () => {
    const res = await fetch("http://localhost:5000/api/admin/bank");
    const data = await res.json();

    const bankData = Array.isArray(data) ? data[0] : data;

    if (!bankData || Object.keys(bankData).length === 0) {
      setIsNew(true);
      setBank({});
    } else {
      setIsNew(false);
      setBank(bankData);
    }
  };

  const saveBank = async () => {
    const formData = new FormData();

    Object.keys(files).forEach((key) => {
      if (files[key]) formData.append(key, files[key]);
    });

    Object.keys(bank).forEach((key) => {
      formData.append(key, bank[key]);
    });

    await fetch("http://localhost:5000/api/admin/bank", {
      method: "POST",
      body: formData,
    });

    alert("Saved ✅");
    setIsEditing(false);
    setIsNew(false);
    fetchBank();
  };

  const renderField = (label: string, key: string) => (
  <FloatingOutlineInput
    label={label}
    value={bank?.[key] || ""}
    disabled={!isEditing && !isNew}
    onChange={(e) =>
      setBank({ ...bank, [key]: e.target.value })
    }
  />
);

  const renderQR = (key: string) => (
  <div className="space-y-2">
    <input
      type="file"
      disabled={!isEditing && !isNew}
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) setFiles({ ...files, [key]: file });
      }}
    />

    {(files[key] || bank?.[key]) && (
      <img
        src={
          files[key]
            ? URL.createObjectURL(files[key])
            : `http://localhost:5000/uploads/${bank[key]}`
        }
        className="w-24 mt-2 rounded"
      />
    )}
  </div>
);
return (
  <div className="w-full px-3 md:px-6 py-6 text-left">

    {/* HEADER */}
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-[#9f2089] mb-6">
        Payment Settings
      </h1>

      <button
        onClick={() => (isEditing ? saveBank() : setIsEditing(true))}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
          isEditing ? "bg-green-500 text-white" : "bg-black text-white"
        }`}
      >
        {isEditing ? "Save" : "Edit"}
      </button>
    </div>

    {/* TABS */}
    <div className="flex gap-3 mb-6">
      <button
        onClick={() => setTab("bank")}
        className={`px-4 py-2 rounded ${
          tab === "bank"
            ? "bg-[#9f2089] text-white"
            : "bg-gray-200"
        }`}
      >
        Bank
      </button>

      <button
        onClick={() => setTab("upi")}
        className={`px-4 py-2 rounded ${
          tab === "upi"
            ? "bg-[#9f2089] text-white"
            : "bg-gray-200"
        }`}
      >
        UPI
      </button>
    </div>

    {/* BANK SECTION */}
    {tab === "bank" && (
      <div className="space-y-4 w-full md:w-[60%]">
        {renderField("Account Number", "account_no")}
        {renderField("Account Holder Name", "holder_name")}
        {renderField("Bank Name", "bank_name")}
        {renderField("Branch Name", "branch_name")}
        {renderField("IFSC Code", "ifsc_code")}
      </div>
    )}

    {/* UPI SECTION */}
    {tab === "upi" && (
      <div className="space-y-4 w-full md:w-[60%]">

        <div className="flex gap-2 mb-4">
          {["paytm", "gpay", "phonepe"].map((item) => (
            <button
              key={item}
              onClick={() => setUpiTab(item as any)}
              className={`px-3 py-1 rounded ${
                upiTab === item
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        {upiTab === "paytm" && (
          <div className="space-y-3">
            {renderField("Paytm UPI", "paytm_upi")}
            {renderField("Paytm Mobile", "paytm_mobile")}
            {renderQR("paytm_qr")}
          </div>
        )}

        {upiTab === "gpay" && (
          <div className="space-y-3">
            {renderField("GPay UPI", "gpay_upi")}
            {renderField("GPay Mobile", "gpay_mobile")}
            {renderQR("gpay_qr")}
          </div>
        )}

        {upiTab === "phonepe" && (
          <div className="space-y-3">
            {renderField("PhonePe UPI", "phonepe_upi")}
            {renderField("PhonePe Mobile", "phonepe_mobile")}
            {renderQR("phonepe_qr")}
          </div>
        )}

      </div>
    )}

  </div>
);
}