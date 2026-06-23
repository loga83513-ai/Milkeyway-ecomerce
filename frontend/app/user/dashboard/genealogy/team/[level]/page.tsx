"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

export default function LevelUsersPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const level = params.level;
  const refId = searchParams.get("ref");

  const [users, setUsers] = useState<any[]>([]);

  const type = searchParams.get("type"); // active அல்லது total

useEffect(() => {
  if (!level || !refId) return;

  const url = type === "active"
    ? `http://localhost:5000/api/users/activated-users/${refId}/${level}`
    : `http://localhost:5000/api/users/genealogy-users/${refId}/${level}`;

  fetch(url)
    .then(res => res.json())
    .then(data => setUsers(data));

}, [level, refId, type]);
  return (
  <div className="p-6 bg-pink-50 min-h-screen">

      <h2 className="text-white text-2xl mb-4">
        View Downline - Level {level}
      </h2>

      <div className="bg-white p-4 rounded shadow-md">

        <table className="w-full text-sm border">
          <thead>
            <tr className="bg-gray-200">
  <th className="p-2">S.NO</th>
  <th className="p-2">Member</th>
  <th className="p-2">Sponsor</th>
  <th className="p-2">Binary Count</th>
  <th className="p-2">Date</th>
  <th className="p-2">Action</th>
</tr>
          </thead>

          <tbody>
            {users.map((u, i) => (
             <tr key={i} className="border-t text-center">
  <td className="p-2">{i + 1}</td>

  <td className="p-2">
    {u.username} ({u.ref_id})
  </td>

  <td className="p-2">
    {u.sponsor_name || "-"}
  </td>

  {/* 🔥 NEW BINARY COUNTS */}
  <td className="p-2 text-blue-600 font-semibold">
    L: {u.left_count} | R: {u.right_count}
  </td>

  <td className="p-2">
    {new Date(u.created_at).toLocaleString()}
  </td>

  {/* 🔥 GENEALOGY BUTTON */}
  <td className="p-2">
    <button
      onClick={() =>
      router.push(`/user/dashboard/genealogy/my-team?ref=${u.ref_id}`)
      }
      className="bg-pink-500 text-white px-3 py-1 rounded"
    >
      Go to Genealogy
    </button>
  </td>
</tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}