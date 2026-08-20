import React from "react";
import LoginForm from "../components/ui/LoginForm";

function Login() {
  return (
  
    <div className="flex text-white">
      <div className="relative left w-1/2 h-screen bg-[url('/images/signUp.png')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full p-20 text-center">
          <h1 className="text-5xl font-bold mb-8">
            <span className="text-blue-600">OX</span>DA
          </h1>

          <div className="max-w-md">
            <p className="text-xl italic mb-4">
              “Security is a process, not a product, and it requires constant
              vigilance, adaptation, and awareness to stay ahead of evolving
              threats.”
            </p>

            <div className="text-right w-full">
              <p className="font-semibold">— Bruce Schneier</p>
              <p className="text-sm text-gray-300 font-light">
                Security technologist
              </p>
            </div>
          </div>
        </div>
      </div>

    
      <div className="right w-1/2 text-black">
        <div className="flex min-h-svh flex-col items-center justify-center">
          <LoginForm />
         
        </div>
      </div>
    </div>
  );
}

export default Login;
