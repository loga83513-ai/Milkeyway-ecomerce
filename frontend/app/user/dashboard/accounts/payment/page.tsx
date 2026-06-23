"use client";

import { useEffect, useState } from "react";
import { Pencil, Check } from "lucide-react";
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input";

export default function PaymentPage() {
  const [user, setUser] = useState<any>(null);
  const [bank, setBank] = useState<any>({});
  const [isNew, setIsNew] = useState(false);
  const [file, setFile] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    if (u) {
      setUser(u);
      fetchBank(u.id);
    }
  }, []);

  const fetchBank = async (userId: number) => {
    const res = await fetch(`http://localhost:5000/api/bank/${userId}`);
    const data = await res.json();

    if (!data || Object.keys(data).length === 0) {
      setIsNew(true);
      setBank({});
    } else {
      setIsNew(false);
      setBank(data);
    }
  };

  const saveBank = async () => {
    const formData = new FormData();

    Object.keys(bank).forEach((key) => {
      formData.append(key, bank[key]);
    });

    if (file) {
      formData.append("qr_image", file);
    }

    await fetch(`http://localhost:5000/api/bank/${user.id}`, {
      method: "POST",
      body: formData,
    });

    alert("Saved ✅");
    setIsEditing(false);
    setIsNew(false);
    fetchBank(user.id);
  };

  // ✅ FLOATING FIELD
  const renderField = (label: string, key: string) => (
    <FloatingOutlineInput
      label={label}
      value={bank?.[key] || ""}
      readOnly={!isEditing && !isNew}
      onChange={(e) =>
        setBank({ ...bank, [key]: e.target.value })
      }
    />
  );

  return (
   <div className="pt-6 px-4 w-full overflow-x-hidden">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#9f2089]">
          Bank & Payment Details
        </h2>

        {!isNew && (
          <button
            onClick={() =>
              isEditing ? saveBank() : setIsEditing(true)
            }
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium ${
              isEditing
                ? "bg-green-500 text-white"
                : "bg-black text-white"
            }`}
          >
            {isEditing ? <Check size={14} /> : <Pencil size={14} />}
            {isEditing ? "Save" : "Edit"}
          </button>
        )}
      </div>

      {/* FORM */}
     <div className="w-full max-w-xl flex flex-col gap-3">

        {renderField("Account Holder Name", "holder_name")}
        {renderField("Account Number", "account_no")}
        {renderField("Bank Name", "bank_name")}
        {renderField("Branch Name", "branch_name")}
        {renderField("IFSC Code", "ifsc_code")}

        {/* SAVE BUTTON FOR NEW USER */}
        {isNew && (
          <button
            onClick={saveBank}
            className="mt-4 bg-[#9f2089] text-white py-2 rounded-md font-medium"
          >
            Save Payment Details
          </button>
        )}

      </div>

    </div>
  );
}