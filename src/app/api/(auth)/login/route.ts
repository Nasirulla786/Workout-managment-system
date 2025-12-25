import { prisma } from "@/lib/prisma";
import generateToken from "@/lib/token";
import bcrypt, { compare } from "bcryptjs";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const email = data.email;
    const pass = data.password;

    // console.log(email , pass)

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    // console.log("this is user", user);

    if (!user) {
      throw new Error("incorrect email and password");
    }

    // console.log(pass , user?.password);
    const ComparePass = bcrypt.compare(pass, user?.password);
    console.log("this is ompare pass", ComparePass);
    if (!ComparePass) {
      throw new Error("incorrect email and password");
    }

    const token = generateToken(user?.id.toString());

    const cooki = await cookies();
    cooki.set({
      name: "token",
      value: token,
    });

    return NextResponse.json({
      success: true,
      message: "Login sucessFully!",
    });
  } catch (error) {
    console.log("login api error");
    throw error;
  }
}
