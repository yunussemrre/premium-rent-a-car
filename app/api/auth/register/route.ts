import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";

export async function POST(request: Request) {
    try {
        await dbConnect();
        const { name, email, password, phone } = await request.json();

        // Bu maille daha önce kayıt olunmuş mu?
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: "Bu e-posta zaten kayıtlı" }, { status: 400 });
        }

        // Yeni kullanıcıyı oluştur
        const newUser = await User.create({
            name,
            email,
            password, // Gerçek projede şifre hash'lenmeli (bcrypt), şimdilik düz tutuyoruz
            phone,
            role: "user" // Yeni üye olan herkes varsayılan olarak kullanıcıdır
        });

        return NextResponse.json({ message: "Kayıt başarılı", user: newUser }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Kayıt sırasında bir hata oluştu" }, { status: 500 });
    }
}