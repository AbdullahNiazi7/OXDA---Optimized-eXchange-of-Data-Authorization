import React from "react";
const UserDashboard = () => {
  const handleLogout = () => {
  localStorage.removeItem("token");   
  window.location.href = "/login";    
};
  return (
<div className="min-h-screen bg-gray-50 p-6">

<div className="flex justify-between items-center mb-8">
<h2 className="text-3xl font-bold text-gray-800">User Dashboard</h2>
<button onClick={handleLogout} className="px-5 py-2 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition">
Logout
</button>
</div>



<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
<h3 className="font-semibold text-xl">Profile</h3>
<p className="text-sm text-gray-500 mt-2">View and update your profile information</p>
</div>


<div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
<h3 className="font-semibold text-xl">My Activity</h3>
<p className="text-sm text-gray-500 mt-2">Track your recent actions and history</p>
</div>


<div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
<h3 className="font-semibold text-xl">Settings</h3>
<p className="text-sm text-gray-500 mt-2">Manage your account preferences</p>
</div>
</div>
</div>
);
};

export default UserDashboard;