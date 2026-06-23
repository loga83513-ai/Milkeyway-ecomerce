"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [data, setData] = useState<any>({});
const [user, setUser] = useState<any>(null);
const [news, setNews] = useState<any[]>([]); 

  const router = useRouter();

  
const fetchUser = async (id: number) => {
  try {
    const res = await fetch(`http://localhost:5000/api/users/${id}`);
    const d = await res.json();
    setUser(d);
  } catch (err) {
    console.error("User Fetch Error:", err);
  }
};
  const fetchNews = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/news");
    const d = await res.json();
    setNews(Array.isArray(d) ? d : []);
  } catch (err) {
    console.error(err);
  }
};
 const fetchDashboard = async (id: number) => {
  try {
    const res = await fetch(`http://localhost:5000/api/users/dashboard/${id}`);
    const text = await res.text();

    const d = JSON.parse(text.trim());

    const activationRes = await fetch("http://localhost:5000/api/pairs/activation");
    const purchaseRes = await fetch("http://localhost:5000/api/pairs/purchase");
    const fundRequestRes = await fetch(
      `http://localhost:5000/api/fund/user/${id}`
    );

    const activationData = await activationRes.json();
    const purchaseData = await purchaseRes.json();
    const fundRequestData = await fundRequestRes.json();

    // 🔥 COMMON SUM FUNCTION
    const sumAmount = (arr: any[]) =>
      Array.isArray(arr)
        ? arr.reduce((sum, item) => sum + Number(item.amount || 0), 0)
        : 0;

    const activationTotal = sumAmount(activationData);
    const purchaseTotal = sumAmount(purchaseData);

    const approvedFundTotal = Array.isArray(fundRequestData)
      ? fundRequestData
          .filter((item: any) => item.status === "Approved")
          .reduce(
            (sum: number, item: any) =>
              sum + Number(item.amount || 0),
            0
          )
      : 0;

    setData({
      ...d,
      purchasePair: activationTotal,
      repurchasePair: purchaseTotal,
    });

  } catch (err) {
    console.error("Dashboard Error:", err);
  }
};
useEffect(() => {
  const u = JSON.parse(localStorage.getItem("user") || "null");
  if (!u) return;

  fetchUser(u.id);
  fetchDashboard(u.id);
  fetchNews(); // ✅ correct place
}, []);
  return (
  <div className="p-6 bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen text-black">

    {/* TOP BAR */}
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-bold">
        Welcome Milkey Way Galaxy
      </h2>

      <button
        onClick={() =>
          router.push("/user/dashboard/transaction/fund-request")
        }
        className="bg-green-600 px-4 py-2 rounded text-sm text-white"
      >
        Fund Request
      </button>
    </div>

    {/* MAIN GRID */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      {/* PROFILE CARD */}
      <div className="bg-white p-4 rounded shadow">
        <h3
  className={`font-semibold mb-2 ${
    user?.status === "active"
      ? "text-green-600"
      : "text-red-500"
  }`}
>
  {user?.status === "active" ? "Active" : "Inactive"}
</h3>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow">
            {user?.username?.charAt(0).toUpperCase() || "G"}
          </div>

          <div>
            <p className="font-bold">
  {user?.username} <span className="text-sm text-gray-500">({user?.ref_id})</span>
</p>
<p className="font-bold">
  Intro: {user?.intro_name || "N/A"} <span className="text-sm text-gray-500">({user?.intro_id || "-"})</span>
</p>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          <p>Rank: <span className="font-bold text-black">Not Achieved</span></p>
        </div>
        <div className="flex justify-between mt-4 text-sm">
          <div>
  <p>Purchase Income</p>
  <p className="font-bold text-green-600">
    ₹ {Number(data.activationPair || 0).toFixed(2)}
  </p>
</div>
  <div>
  <p>Repurchase Income</p>
  <p className="font-bold text-green-600">
    ₹ {Number(data.purchasePair || 0).toFixed(2)}
  </p>
</div>

</div>
        <div className="flex justify-between mt-4 text-sm"><div>
          <p>Purchase PV </p> 
          <p className="font-bold text-black"> {user?.AL || 0} /  {user?.AR || 0}</p>
        </div>
      <div>    
    <p>Repurchase PV</p> 
    <p className="font-bold text-black"> {user?.PL || 0} /  {user?.PR || 0}</p>
    </div>
    
  </div>
  


        <div className="flex justify-between mt-4 text-sm">
          <div>
            <p>Unpaid Income</p>
            <p className="font-bold text-black">₹ {Number(data.unpaidIncome || 0).toFixed(2)}</p>
          </div>

          <div>
            <p>Paid Income</p>
            <p className="font-bold text-black">₹ {Number(data.paidIncome || 0).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* INCOME CARDS */}
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2">
          Incomes and Transactions
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

          <Card
  title="My Direct"
  value={`${data.mydirect_active || 0} / ${data.mydirect_total || 0}`}
  path="/user/dashboard/genealogy/my-direct"
  isCurrency={false}
/>
          <Card
  title="My Team"
  value={`${data.myteam_active || 0} / ${data.myteam_total || 0}`}
  path="/user/dashboard/genealogy/my-team"
  isCurrency={false}
/>
          <Card title="Self Purchase" value={data.selfPurchase} path="/user/orders/pending" />
          <Card title="Total Earnings" value={data.earnings} path="/user/dashboard/income/total" />

          <Card title="Rewards" value={data.rewards} path="/user/dashboard/income/rewards" />
          <Card
  title="Fund Request"
  value={data.fundRequest}
  path="/user/dashboard/transaction/fund-request"
/>
          <Card
  title="Fund Transfer"
  value={data.fundTransfer}
  path="/user/dashboard/transaction/transfer"
/>
          <Card
  title="Orders"
  value={data.orders}
  path="/user/orders/completed"
  isCurrency={false}
/>

          <Card title="Internal Transfer"value={data.internalTransfer}path="/user/dashboard/transaction/internal"/>
          <Card
  title="Withdraw"
  value={data.withdraw}
  path="/user/dashboard/payout/withdraw"
/>
          <Card title="Purchase Wallet" value={data.purchaseWallet} />
<Card title="Earning Wallet" value={data.repurchaseWallet} />

        </div>
      </div>
    </div>

    {/* BOTTOM SECTION */}
    <div className="grid md:grid-cols-3 gap-4 mt-6">

      {/* ACHIEVERS */}
      <div className="bg-white rounded shadow overflow-hidden">
        <div className="p-4 border-b font-bold">
          Achievers
        </div>

        <div className="h-40 overflow-hidden">
          <div className="animate-marquee p-4 space-y-3 text-sm">
            <p>Coming Soon</p>
          </div>
        </div>
      </div>

      {/* NEWS */}
     <div className="bg-white rounded shadow overflow-hidden">
  <div className="p-4 border-b font-bold">News</div>

  <div className="h-40 overflow-hidden">
    <div className="animate-marquee p-4 space-y-5 text-sm">

      {news.map((n: any) => (
        <div key={n.id} className="border-b pb-2">

          {/* TITLE */}
          <p className="font-bold text-[#9f2089]">
             {n.title}
          </p>

          {/* CONTENT (2 line limit) */}
          <p className="text-gray-900 text-xs line-clamp-2 leading-relaxed">
            {n.content}
          </p>

        </div>
      ))}

    </div>
  </div>
</div>

      {/* RECENT ACTIVITIES */}
      <div className="bg-white rounded shadow">
        <div className="p-4 border-b font-bold">
          Recent Activities
        </div>

        <div className="p-4 text-sm space-y-2">
          <p>John (REF123) - ₹500</p>
          <p>Ram (REF456) - ₹300</p>
          <p>Kumar (REF789) - ₹900</p>
        </div>
      </div>

    </div>
  </div>
);
}
function Card({ title, value, path, isCurrency = true }: any) {
  const router = useRouter();

  return (
    <div
      onClick={() => path && router.push(path)}
      className="bg-white p-3 rounded-xl shadow text-sm cursor-pointer hover:scale-105 transition"
    >
      <p className="text-xs opacity-70">{title}</p>

      <p className="font-bold text-lg mt-1">
        {isCurrency ? `₹ ${Number(value || 0).toFixed(2)}` : value}
      </p>
    </div>
  );
}