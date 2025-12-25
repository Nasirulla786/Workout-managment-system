// src/app/api/(auth)/signup/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import uploadOnCloudinary from "@/lib/cloudinary";
import bcrypt from "bcryptjs";
import generateToken from "@/lib/token";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Extract values from FormData
    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const password = formData.get("password")?.toString() || "";
    const age = Number(formData.get("age") || 0);
    const weight = Number(formData.get("weight") || 0);
    const height = Number(formData.get("height") || 0);
    const profileImageFile = formData.get("profileImage") as File | null;

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Upload image if present
    let profileImageUrl: string | null = null;
    if (profileImageFile) {
      const uploadResult: any = await uploadOnCloudinary(profileImageFile);
      profileImageUrl = uploadResult.secure_url;
    }

    // Create user in database
    const user = await prisma.user.create({
      data: {
        name: name || null,
        email,
        password: hashedPassword,
        age,
        weight,
        height,
        profileImage: profileImageUrl,
      },
    });

    if (!user) {
      return NextResponse.json({
        success: false,
        message: "User not found..!",
      });
    }

    const token = generateToken(user.id.toString());

    const cookie = await cookies();
    cookie.set({
      name: "token",
      value: token,
    });



    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { success: false, error: "Signup failed" },
      { status: 500 }
    );
  }
}
