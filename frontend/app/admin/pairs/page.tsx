"use client";

import { useState } from "react";
import ActivationPair from "./ActivationPair";
import PurchasePair from "./PurchasePair";

export default function PairPage() {
  const [activeTab, setActiveTab] = useState<null | "activation" | "purchase">(null);

  return (
    <div className="p-6">

      {/* 🔘 BUTTONS */}
      <div className="flex gap-4 mb-6">
        
        <button
          onClick={() => setActiveTab("activation")}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white"
        >
          Activation Pair
        </button>

        <button
          onClick={() => setActiveTab("purchase")}
          className="px-4 py-2 rounded-lg bg-purple-600 text-white"
        >
          Purchase Pair
        </button>

      </div>

      {/* ❌ Initial → nothing */}
      {!activeTab && (
        <p className="text-gray-500">
          👉 Please select a pair type
        </p>
      )}

      {/* ✅ Load only after click */}
      {activeTab === "activation" && <ActivationPair />}
      {activeTab === "purchase" && <PurchasePair />}

    </div>
  );
}