import { NextResponse } from "next/server";
import dbConnect from "../../../lib/db";
import User from "../../../models/User";

export async function GET() {
  try {
    await dbConnect();
    const users = await User.find({}, "-password"); // güvenlik
    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ error: "Kullanıcılar çekilemedi" }, { status: 500 });
  }
}