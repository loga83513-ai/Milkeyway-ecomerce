export default function UserDashboard() {
  return (
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4">
        
        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold">Total Orders</h2>
          <p className="text-2xl font-bold">25</p>
        </div>

        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold">Wallet Balance</h2>
          <p className="text-2xl font-bold">₹5000</p>
        </div>

        <div className="p-4 bg-white shadow rounded">
          <h2 className="text-lg font-semibold">Team Members</h2>
          <p className="text-2xl font-bold">12</p>
        </div>

      </div>

    </div>
  );
}