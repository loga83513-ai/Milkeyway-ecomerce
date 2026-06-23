"use client"


import { CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { FloatingOutlineInput } from "../../components/ui/floating-outline-input"

export default function RegisterPage() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const router = useRouter()
  //const [introId, setIntroId] = useState("")
const [position, setPosition] = useState("")
const [introUser, setIntroUser] = useState<any>(null);
const [userCount, setUserCount] = useState(0);
const [showPopup, setShowPopup] = useState(false);
const [popupData, setPopupData] = useState<any>(null);
const searchParams = useSearchParams();
const refId = searchParams.get("ref_id")?.toUpperCase();
console.log("REF ID:", refId);   // 🔥 ADD HERE

//form for auto_fill
const [formData, setFormData] = useState({
  username: "",
  email: "",
  password: "",
  phone: "",
  intro_id: "",
  intro_name: ""
});

//autofill Inro_id
useEffect(() => {
  if (refId) {
    fetch(`http://localhost:5000/api/users/get-name/${refId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Invalid response");
        return res.json();
      })
      .then((data) => {
        setFormData((prev) => ({
          ...prev,
          intro_id: refId,
          intro_name: data.username
        }));
      })
      .catch((err) => {
        console.error("Error fetching intro name", err);
      });
  }
}, [refId]);
useEffect(() => {
  console.log("FORM DATA:", formData);
}, [formData]);


useEffect(() => {
  fetch("http://localhost:5000/api/users/count")
    .then(res => res.json())
    .then(data => setUserCount(data.count));
}, []);
const checkIntro = async (id: string): Promise<void> => {
  if (!id) {
    setIntroUser(null)
    return
  }
console.log("CHECKING INTRO:", id);
  try {
    const res = await fetch(`http://localhost:5000/api/users/check-intro/${id.toUpperCase()}`)
    const data = await res.json()

    if (data.valid) {
  setIntroUser(data.user);

  setFormData((prev) => ({
    ...prev,
    intro_name: data.user.username   // ✅ ADD THIS
  }));

} else {
  setIntroUser(null);

  setFormData((prev) => ({
    ...prev,
    intro_name: ""   // ✅ CLEAR
  }));
}
  } catch {
    setIntroUser(null)
  }
}
const handleRegister = async (e: any) => {
  e.preventDefault();
  console.log("🔥 REGISTER CLICKED");
   // ✅ ADD THIS VALIDATION HERE 👇
  if (userCount !== 0 && (!formData.intro_id || !position)) {
    toast.error("Intro ID & Position required ❌");
    return;
  }

  try {
    console.log("📤 Sending request...");   // 👈 ADD THIS

    const res = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        email,
        password,
        phone,
        intro_id: userCount === 0 ? null : formData.intro_id.toUpperCase(),
        position: userCount === 0 ? "T" : position
      })
    });

    console.log("📥 Response received");   // 👈 ADD THIS

    const text = await res.text();
console.log("RAW RESPONSE:", text);

let data;

try {
  data = JSON.parse(text);
} catch (e) {
  throw new Error("Server not returning JSON ❌");
}
    console.log("📡 DATA:", data);

    if (!res.ok) {
      throw new Error(data.error);
    }

    setPopupData(data.data);
    setShowPopup(true);

  } catch (err: any) {
    console.error("❌ ERROR:", err);
    toast.error(err.message || "Register failed ❌");
  }
};

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">

      <Navbar />

      {/* CENTER CONTENT */}
      <main className="flex-1 flex items-center justify-center py-6 px-4">

        {/* FORM CARD */}
        <form
  onSubmit={handleRegister}
  className="space-y-3 w-full max-w-sm bg-white p-6 rounded-lg shadow"
>
          <h2 className="text-lg font-bold text-center">Register</h2>
          {/* ✅ ONLY SHOW IF NOT FIRST USER */}
{/* ✅ ONLY SHOW IF NOT FIRST USER */}
{userCount !== 0 && (
  <>
    {/* 🔥 Referral Info */}
    {refId && (
      <p className="text-green-600 text-sm font-medium">
        Referred by {formData.intro_name || "Loading..."}
      </p>
    )}

    {/* 🔥 INTRO ID INPUT */}
    <FloatingOutlineInput
      label="Introducer ID"
      value={formData.intro_id}
      onChange={(e) => {
        const value = e.target.value;

        setFormData({ ...formData, intro_id: value });

        if (!refId) {
          checkIntro(value);
        }
      }}
      
      readOnly={!!refId}
      
    />

    {/* 🔥 NAME DISPLAY */}
    {!refId && formData.intro_id && (
      <p className="text-sm mt-1">
        {introUser ? (
          <span className="text-green-600">
            Name: {introUser.username}
          </span>
        ) : (
          <span className="text-red-500">
            Invalid Introducer ID
          </span>
        )}
      </p>
    )}

    {/* 🔥 POSITION */}
    <select
      className="w-full border p-2 rounded"
      value={position}
      onChange={(e) => setPosition(e.target.value)}
    >
      <option value="">Select Position</option>
      <option value="L">Left</option>
      <option value="R">Right</option>
    </select>
  </>
)}
          <FloatingOutlineInput
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <FloatingOutlineInput
            label="Phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          
          <FloatingOutlineInput
          label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <FloatingOutlineInput
  label="Password"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

         <Button type="submit" className="w-full">Register</Button>
         
        </form>
        

      </main>
      
      {showPopup && popupData && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">

    <div className="bg-white p-6 rounded-lg shadow-lg w-[350px] text-center">

      <div className="flex flex-col items-center mb-4">

  {/* ✅ GREEN TICK ICON */}
  <CheckCircle className="text-green-600 w-14 h-14 mb-2" />

  <h2 className="text-lg font-bold text-green-600 text-center">
    Registered Successfully 
  </h2>

  <h2 className="text-lg font-bold text-gray-600">
    Welcome To MilkyWay
  </h2>

</div>

      <div className="text-left space-y-2 text-sm">

        <p><b>Your Name:</b> {popupData.username}</p>
        <p><b>Your User ID:</b> {popupData.ref_id}</p>
        <p><b>Your Password:</b> {popupData.password}</p>
        <p><b>Introducer Name:</b> {popupData.intro_name || "-"}</p>
        <p><b>Introducer ID:</b> {popupData.intro_id || "-"}</p>
        

      </div>

      <button
        onClick={() => {
          setShowPopup(false)
          router.push("/login")
        }}
        className="mt-4 w-full bg-[#9f2089] text-white py-2 rounded"
      >
        OK
      </button>

    </div>
  </div>
)}

      {/* FOOTER */}
      <div className="py-2">
        <Footer />
      </div>

    </div>
  )
  
}