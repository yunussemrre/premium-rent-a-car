import { NextResponse } from "next/server";
import dbConnect from "../../../lib/db";
import Car from "../../../models/Car";

// 1. ARAÇLARI LİSTELEME (GET)
export async function GET() {
  try {
    await dbConnect();
    const cars = await Car.find({});
    return NextResponse.json(cars);
  } catch (error: any) {
    return NextResponse.json({ error: "Veriler alınamadı" }, { status: 500 });
  }
}

// 2. YENİ ARAÇ EKLEME (POST) - İŞTE EKSİK OLAN BUYDU!
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();

    // Veritabanına yeni aracı kaydet
    const newCar = await Car.create(body);

    return NextResponse.json(newCar, { status: 201 });
  } catch (error: any) {
    console.error("ARAÇ EKLEME HATASI:", error.message);
    return NextResponse.json({ error: "Araç eklenemedi: " + error.message }, { status: 400 });
  }
}