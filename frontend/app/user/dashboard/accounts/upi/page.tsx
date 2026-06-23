"use client";

import { useEffect, useState } from "react";
import { Pencil, Check } from "lucide-react";
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input";

export default function UpiPage() {
  const [user, setUser] = useState<any>(null);

  const [upiData, setUpiData] = useState<any>({
    GPay: {},
    PhonePe: {},
    Paytm: {},
  });

  const [method, setMethod] = useState("GPay");
  const [editMode, setEditMode] = useState(false);
  const [file, setFile] = useState<any>(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    if (u) {
      setUser(u);
      fetchUpi(u.id);
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const fetchUpi = async (userId: number) => {
    const res = await fetch(`http://localhost:5000/api/upi/${userId}`);
    const data = await res.json();

    const formatted: any = {
      GPay: {},
      PhonePe: {},
      Paytm: {},
    };

    if (Array.isArray(data)) {
      data.forEach((item: any) => {
        formatted[item.payment_method] = item;
      });
    } else if (data.payment_method) {
      formatted[data.payment_method] = data;
    }

    setUpiData(formatted);
  };

  const handleChange = (key: string, value: string) => {
    setUpiData({
      ...upiData,
      [method]: {
        ...upiData[method],
        [key]: value,
        payment_method: method,
      },
    });
  };

  const saveData = async () => {
    const current = upiData[method] || {};

    const formData = new FormData();
    formData.append("phone", current.phone || "");
    formData.append("upi_id", current.upi_id || "");
    formData.append("payment_method", method);

    if (file) {
      formData.append("qr_image", file);
    }

    await fetch(`http://localhost:5000/api/upi/${user.id}`, {
      method: "POST",
      body: formData,
    });

    alert("Saved ✅");
    setEditMode(false);
    setFile(null);
    fetchUpi(user.id);
  };

  const current = upiData[method] || {};

  return (
    <div className="pt-6 md:pt-10 px-0 md:px-0 relative z-0 overflow-x-hidden">
     <div className="h-screen flex items-start bg-white-100 w-full">

        <div className="w-full max-w-lg p-4">
          
          <h1 className="text-2xl font-bold text-[#9f2089] mb-6">
  UPI Details
</h1>

          {/* PAYMENT METHOD */}
          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Payment Method
            </label>

            <div className="flex gap-6 justify-center">
              {["GPay", "PhonePe", "Paytm"].map((m) => (
                <label key={m} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="payment_method"
                    value={m}
                    checked={method === m}
                    onChange={() => setMethod(m)}
                  />
                  {m}
                </label>
              ))}
            </div>
          </div>

          {/* PHONE */}
          <div className="mb-3">
            <FloatingOutlineInput
              label="Phone Number"
              value={current.phone || ""}
              readOnly={!editMode}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>

          {/* UPI */}
          <div className="mb-3">
            <FloatingOutlineInput
              label="UPI ID"
              value={current.upi_id || ""}
              readOnly={!editMode}
              onChange={(e) => handleChange("upi_id", e.target.value)}
            />
          </div>

          {/* QR */}
          <div className="mb-4 text-center">
            <label className="block text-sm mb-2">QR Code</label>

            {current.qr_image && (
              <img
                src={current.qr_image}
                className="w-24 mx-auto mb-2 border rounded"
              />
            )}

            {editMode && (
              <div className="flex flex-col items-center gap-2">

                <input
                  type="file"
                  id="fileUpload"
                  className="hidden"
                  onChange={(e: any) => setFile(e.target.files[0])}
                />

                <label
                  htmlFor="fileUpload"
                  className="cursor-pointer text-white px-4 py-2 rounded shadow transition hover:opacity-90"
                  style={{ backgroundColor: "#9f2089" }}
                >
                  Upload QR Code
                </label>

                {file && (
                  <p className="text-sm text-gray-600">
                    Selected: {file.name}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* BUTTON */}
          <div className="flex justify-center mt-4">
            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="bg-yellow-500 text-white px-5 py-2 rounded flex items-center gap-2"
              >
                <Pencil size={16} /> Edit
              </button>
            ) : (
              <button
                onClick={saveData}
                className="bg-green-600 text-white px-5 py-2 rounded flex items-center gap-2"
              >
                <Check size={16} /> Save
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}