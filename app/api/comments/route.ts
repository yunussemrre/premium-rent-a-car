import { NextResponse } from "next/server";
import dbConnect from "../../../lib/db";
import Comment from "../../../models/Comment";

// 1. Yorumları Getir (GET)
export async function GET(request: Request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const carId = searchParams.get("carId");

        const comments = await Comment.find({ carId }).sort({ date: -1 });
        return NextResponse.json(comments);
    } catch (error) {
        return NextResponse.json({ error: "Yorumlar alınamadı" }, { status: 500 });
    }
}

// 2. Yeni Yorum Ekle (POST)
export async function POST(request: Request) {
    try {
        await dbConnect();
        const body = await request.json();
        const newComment = await Comment.create(body);
        return NextResponse.json(newComment);
    } catch (error) {
        return NextResponse.json({ error: "Yorum eklenemedi" }, { status: 400 });
    }
}