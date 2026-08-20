import React from "react";

export function AdminDashboard() {
  const handleLogout = () => {
  localStorage.removeItem("token");   
  window.location.href = "/login";    
};
  return (
<div className="min-h-screen bg-gray-900 text-white p-6">

<div className="flex justify-between items-center mb-8">
<h2 className="text-3xl font-bold">Admin Dashboard</h2>
<button onClick={handleLogout} className="px-5 py-2 rounded-xl bg-red-600 text-white font-medium hover:bg-red-700 transition">
Logout
</button>
</div>



<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
<div className="bg-gray-800 p-6 rounded-2xl shadow hover:bg-gray-700 transition">
<h3 className="font-semibold text-lg">Users</h3>
<p className="text-sm text-gray-400 mt-2">Manage application users</p>
</div>


<div className="bg-gray-800 p-6 rounded-2xl shadow hover:bg-gray-700 transition">
<h3 className="font-semibold text-lg">Reports</h3>
<p className="text-sm text-gray-400 mt-2">View analytics and reports</p>
</div>


<div className="bg-gray-800 p-6 rounded-2xl shadow hover:bg-gray-700 transition">
<h3 className="font-semibold text-lg">Settings</h3>
<p className="text-sm text-gray-400 mt-2">System configuration</p>
</div>


<div className="bg-gray-800 p-6 rounded-2xl shadow hover:bg-gray-700 transition">
<h3 className="font-semibold text-lg">Logs</h3>
<p className="text-sm text-gray-400 mt-2">Security and activity logs</p>
</div>
</div>
</div>
);
}

export default AdminDashboard;
