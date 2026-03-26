import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { email, carId } = await request.json();

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ error: "Kullanıcı yok" }, { status: 404 });

    // Varsa çıkar, yoksa ekle
    if (user.favorites.includes(carId)) {
      user.favorites = user.favorites.filter((id: string) => id !== carId);
    } else {
      user.favorites.push(carId);
    }

    await user.save();
    return NextResponse.json({ favorites: user.favorites });
  } catch (error) {
    return NextResponse.json({ error: "Hata" }, { status: 500 });
  }
}