"use client";

import { useEffect, useState } from "react";
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input";

export default function AddressPage() {
  const [user, setUser] = useState<any>(null);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [form, setForm] = useState<any>({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    if (u) {
      setUser(u);
      fetchAddresses(u.id);
    }
  }, []);

  const fetchAddresses = async (userId: number) => {
    const res = await fetch(`http://localhost:5000/api/address/${userId}`);
    const data = await res.json();
    setAddresses(data);
  };

  const addAddress = async () => {
    await fetch(`http://localhost:5000/api/address/${user.id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({});
    setShowForm(false);
    fetchAddresses(user.id);
  };

  const setDefault = async (id: number) => {
    await fetch(`http://localhost:5000/api/address/default/${id}`, {
      method: "PUT",
    });

    fetchAddresses(user.id);
  };

  return (
    <div className="pt-6 px-4">

      {/* TITLE */}
      <h2 className="text-2xl font-bold text-[#9f2089]">Manage Addresses</h2>

      {/* ➕ ADD BUTTON */}
      <div
        onClick={() => setShowForm(!showForm)}
        className="border-2 border-dashed border-gray-300 p-4 rounded-lg text-[#9f2089] cursor-pointer mb-6 flex items-center gap-3 hover:bg-[#fdf4fb] transition max-w-xl"
      >
        <span className="text-2xl font-bold">+</span>
        <span className="font-semibold text-sm">
          ADD A NEW ADDRESS
        </span>
      </div>

      {/* 📝 FORM */}
      {showForm && (
        <div className="border rounded-xl p-4 mb-6 shadow-sm max-w-xl">

          <h3 className="font-semibold mb-4 text-base">
            Add New Address
          </h3>

          <div className="grid grid-cols-2 gap-3">

            <FloatingOutlineInput
              label="Full Name"
              value={form.full_name || ""}
              onChange={(e) =>
                setForm({ ...form, full_name: e.target.value })
              }
            />

            <FloatingOutlineInput
              label="Phone Number"
              value={form.phone || ""}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />

            <div className="col-span-2">
              <FloatingOutlineInput
                label="Address"
                value={form.address_line || ""}
                onChange={(e) =>
                  setForm({ ...form, address_line: e.target.value })
                }
              />
            </div>

            <FloatingOutlineInput
              label="City"
              value={form.city || ""}
              onChange={(e) =>
                setForm({ ...form, city: e.target.value })
              }
            />

            <FloatingOutlineInput
              label="Pincode"
              value={form.pincode || ""}
              onChange={(e) =>
                setForm({ ...form, pincode: e.target.value })
              }
            />

            <div className="col-span-2">
              <FloatingOutlineInput
                label="State"
                value={form.state || ""}
                onChange={(e) =>
                  setForm({ ...form, state: e.target.value })
                }
              />
            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 mt-5">
            <button
              onClick={addAddress}
              className="bg-[#9f2089] text-white px-6 py-2 rounded-md"
            >
              Save Address
            </button>

            <button
              onClick={() => setShowForm(false)}
              className="border px-6 py-2 rounded-md"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* 📦 ADDRESS LIST */}
      <div className="space-y-4 max-w-xl">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`border rounded-xl p-4 shadow-sm relative ${
              addr.is_default
                ? "border-[#9f2089] bg-[#fdf4fb]"
                : "bg-white"
            }`}
          >

            {/* DEFAULT BADGE */}
            {addr.is_default && (
              <span className="absolute top-3 right-3 text-xs bg-[#9f2089] text-white px-2 py-1 rounded">
                DEFAULT
              </span>
            )}

            {/* 🔥 NAME */}
            <p className="text-sm">
              <span className="font-semibold">Name:</span>{" "}
              {addr.full_name}
            </p>

            {/* 🔥 PHONE */}
            <p className="text-sm">
              <span className="font-semibold">Mobile:</span>{" "}
              {addr.phone}
            </p>

            {/* 🔥 ADDRESS */}
            <p className="text-sm mt-1">
              <span className="font-semibold">Address:</span>{" "}
              {addr.address_line}
            </p>

            <p className="text-sm">
              <span className="font-semibold">City:</span>{" "}
              {addr.city}
            </p>

            <p className="text-sm">
              <span className="font-semibold">State:</span>{" "}
              {addr.state}
            </p>

            <p className="text-sm">
              <span className="font-semibold">Pincode:</span>{" "}
              {addr.pincode}
            </p>

            {/* ACTION */}
            {!addr.is_default && (
              <button
                onClick={() => setDefault(addr.id)}
                className="mt-3 text-[#9f2089] text-sm font-medium"
              >
                Set as Default
              </button>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}