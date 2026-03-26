import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
    try {
        await dbConnect();
        const { email } = await request.json();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ error: "Bu mail adresi bulunamadı." }, { status: 404 });
        }

        // 6 haneli rastgele kod üret
        const code = Math.floor(100000 + Math.random() * 900000).toString();

        // Kodun 15 dakika geçerli olmasını sağla
        user.resetCode = code;
        user.resetCodeExpires = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();

        // MAİL GÖNDER
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
        });

        await transporter.sendMail({
            from: `"PREMIUM RENT" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Şifre Sıfırlama Kodu 🔐",
            html: `<h1>Şifre Sıfırlama</h1><p>Kodunuz: <strong>${code}</strong></p><p>Bu kod 15 dakika geçerlidir.</p>`
        });

        return NextResponse.json({ message: "Kod gönderildi" });
    } catch (error) {
        return NextResponse.json({ error: "İşlem başarısız" }, { status: 500 });
    }
}