"use client";
import cloudinary from "@/lib/cloudinary";
import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
const SignupPage = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [weight, setWeight] = useState<number>(0);
  const [age, setAge] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [frontendImage, setFrontendImage] = useState<string | null>(null);
  const [backendImage, setBackendImage] = useState<File | null>(null);
  const openImage = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("weight", weight.toString());
    formData.append("age", age.toString());
    formData.append("height", height.toString());
    if (backendImage) {
      formData.append("profileImage", backendImage);
    }

    const res = await fetch("http://localhost:3000/api/signup", {
      method: "POST",
      body: formData,
    });

    const decode = await res.json();
    if(decode){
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
          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-lg bg-black border border-blue-900 focus:border-blue-500 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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

          {/* Age */}
          <input
            type="number"
            placeholder="Age"
            className="w-full px-4 py-3 rounded-lg bg-black border border-blue-900 focus:border-blue-500 outline-none"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
          />

          {/* Weight & Height */}
          <div className="flex gap-4">
            <input
              type="number"
              placeholder="Weight (kg)"
              className="w-1/2 px-4 py-3 rounded-lg bg-black border border-blue-900 focus:border-blue-500 outline-none"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
            />
            <input
              type="number"
              placeholder="Height (cm)"
              className="w-1/2 px-4 py-3 rounded-lg bg-black border border-blue-900 focus:border-blue-500 outline-none"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
            />
          </div>

          {/* Profile Image */}
          <div
            onClick={() => {
              openImage.current?.click();
            }}
            className="w-25 h-25 rounded-full bg-white  flex items-center justify-center"
          >
            {frontendImage ? (
              <Image
                src={frontendImage}
                alt="None"
                width={100}
                height={100}
                className="rounded-full w-full h-full object-contain"
              />
            ) : (
              <label className="block text-sm mb-2 text-gray-300">
                <Plus className="text-black" />
              </label>
            )}
            <input
              type="file"
              accept="image/*"
              hidden
              ref={openImage}
              className="w-full text-sm text-gray-400
              file:mr-4 file:py-2 file:px-4
              file:rounded-lg file:border-0
              file:bg-blue-600 file:text-white
              hover:file:bg-blue-700"
              onChange={(e) => {
                //@ts-ignore
                const file = e.target.files[0];
                setFrontendImage(URL.createObjectURL(file));
                //@ts-ignore
                setBackendImage(file);
              }}
            />
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full mt-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-400 text-black font-semibold hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Login Navigation */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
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

export default SignupPage;
