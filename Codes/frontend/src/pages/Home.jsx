import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-lg w-full">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">
          Welcome to Our System
        </h1>
        <p className="text-gray-600 mb-8">
          A simple and modern platform for users and administrators
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
            <a href="/login">Login</a>
            
          </button>
          <button className="px-6 py-3 rounded-xl border-2 border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition">
            <a href="/signup">Sign Up</a>
          </button>
        </div>
      </div>
    </div>
  );
};
export default Home;
