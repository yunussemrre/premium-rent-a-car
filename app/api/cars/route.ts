import { NextResponse } from "next/server";
// 3 basamak dışarı çıkıyoruz: cars -> api -> app -> ana dizin
import dbConnect from "../../../lib/db";
import Car from "../../../models/Car";

export async function GET() {
    try {
        await dbConnect();
        const cars = await Car.find({});
        return NextResponse.json(cars);
    } catch (error) {
        return NextResponse.json({ error: "Veri çekilemedi" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();
        const car = await Car.create(body);
        return NextResponse.json(car);
    } catch (error) {
        return NextResponse.json({ error: "Ekleme başarısız" }, { status: 400 });
    }
}