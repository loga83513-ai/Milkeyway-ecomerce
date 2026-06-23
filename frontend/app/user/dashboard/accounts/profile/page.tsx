"use client";

import { useEffect, useState } from "react";
import { Pencil, Check } from "lucide-react";
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const adminEdit = params.get("adminEdit");
    const userId = params.get("userId");

    if (adminEdit && userId) {
      fetchUser(Number(userId));
      return;
    }

    const stored = localStorage.getItem("user");

    if (!stored) {
      setLoading(false);
      return;
    }

    const u = JSON.parse(stored);

    if (!u.id) {
      setLoading(false);
      return;
    }

    fetchUser(u.id);
  }, []);

  const fetchUser = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`);
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.log("❌ Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      await fetch(`http://localhost:5000/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      alert("Updated ✅");
      setIsEditing(false);
      localStorage.setItem("user", JSON.stringify(user));
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>No user data ❌</div>;

  // ✅ FLOATING FIELD
  const renderField = (label: string, key: string) => (
    <FloatingOutlineInput
      label={label}
      value={user?.[key] || ""}
      readOnly={!isEditing}
      onChange={(e) =>
        setUser({ ...user, [key]: e.target.value })
      }
    />
  );

  return (
    <div className="pt-5 px-2">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-bold text-[#9f2089]">My Profile</h2>

        <button
          onClick={() =>
            isEditing ? handleUpdate() : setIsEditing(true)
          }
          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${
            isEditing
              ? "bg-green-500 text-white"
              : "bg-black text-white"
          }`}
        >
          {isEditing ? <Check size={14} /> : <Pencil size={14} />}
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>

      {/* FIELDS */}
    <div className="flex flex-col gap-3 max-w-xl">

        {renderField("Full Name", "username")}
        {renderField("Email Address", "email")}
        {renderField("Phone Number", "phone")}

        {/* REFERRAL ID */}
        <FloatingOutlineInput
          label="Referral ID"
          value={user?.ref_id || ""}
          readOnly
        />

        {/* PASSWORD */}
        <div className="flex flex-col gap-2 mt-2">

          <FloatingOutlineInput
            label="Password"
            value="********"
            type="password"
            readOnly
          />

          <button
            onClick={() => (window.location.href = "/forgot-password")}
            className="text-red-500 text-xs font-medium text-left"
          >
            Change Password
          </button>

        </div>

      </div>
    </div>
  );
}