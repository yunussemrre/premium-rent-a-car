import { NextResponse } from "next/server";
import dbConnect from "../../../lib/db";
import Comment from "../../../models/Comment";

// 1. YORUMLARI LİSTELEME (GET)
export async function GET(request: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const carId = searchParams.get("carId");

        // carId varsa o araca özel, yoksa tüm yorumları getirir (Puan ortalaması için)
        const query = carId ? { carId } : {};
        const comments = await Comment.find(query).sort({ date: -1 });

        return NextResponse.json(comments);
    } catch (error: any) {
        return NextResponse.json({ error: "Yorumlar çekilemedi" }, { status: 500 });
    }
}

// 2. YENİ YORUM KAYDETME (POST) - İŞTE EKSİK OLAN BUYDU!
export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();

        // Veritabanına yeni yorumu mühürle
        const newComment = await Comment.create({
            carId: body.carId,
            userName: body.userName,
            userEmail: body.userEmail,
            text: body.text,
            rating: Number(body.rating),
            date: new Date()
        });

        return NextResponse.json(newComment, { status: 201 });
    } catch (error: any) {
        console.error("YORUM KAYIT HATASI:", error.message);
        return NextResponse.json({ error: "Yorum kaydedilemedi" }, { status: 400 });
    }
}