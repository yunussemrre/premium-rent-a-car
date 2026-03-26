import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
    try {
        const { name, email, subject, message } = await request.json();

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
        });

        await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: process.env.EMAIL_USER, // Mesaj senin mailine gelecek
            subject: `YENİ DESTEK TALEBİ: ${subject}`,
            html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee;">
          <h2 style="color: #2563eb;">Yeni Mesaj Bildirimi</h2>
          <p><strong>Gönderen:</strong> ${name} (${email})</p>
          <p><strong>Konu:</strong> ${subject}</p>
          <p><strong>Mesaj:</strong></p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 10px;">${message}</div>
        </div>
      `,
        });

        return NextResponse.json({ message: "Mesajınız iletildi!" });
    } catch (error) {
        return NextResponse.json({ error: "Mesaj gönderilemedi." }, { status: 500 });
    }
}