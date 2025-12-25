"use client";
import cloudinary from "@/lib/cloudinary";
import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
const LoginPage =  () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const obj = {
      email,
      password,
    };

    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      body: JSON.stringify(obj),
    });

    const decode = await res.json();
    if (decode) {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-950 to-black text-white">
      <div className="w-full max-w-md bg-black/60 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-blue-900">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
        <p className="text-center text-gray-400 mb-6">Sign up to get started</p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-lg bg-black border border-blue-900 focus:border-blue-500 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg bg-black border border-blue-900 focus:border-blue-500 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full mt-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-black font-semibold hover:opacity-90 transition"
          >
            LogIn
          </button>
        </form>

        {/* Login Navigation */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Create a new account?{" "}
          <Link
            href="/login"
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
