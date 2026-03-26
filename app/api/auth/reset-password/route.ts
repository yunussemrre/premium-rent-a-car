import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";

export async function POST(request: Request) {
    try {
        await dbConnect();
        const { email, code, newPassword } = await request.json();

        const user = await User.findOne({
            email,
            resetCode: code,
            resetCodeExpires: { $gt: new Date() } // Süresi geçmemiş mi?
        });

        if (!user) {
            return NextResponse.json({ error: "Geçersiz veya süresi dolmuş kod!" }, { status: 400 });
        }

        // Şifreyi güncelle ve kodları temizle
        user.password = newPassword;
        user.resetCode = null;
        user.resetCodeExpires = null;
        await user.save();

        return NextResponse.json({ message: "Şifre başarıyla güncellendi." });
    } catch (error) {
        return NextResponse.json({ error: "İşlem başarısız" }, { status: 500 });
    }
}