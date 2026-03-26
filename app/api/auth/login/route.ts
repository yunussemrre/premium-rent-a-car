import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db"; // 5 basamak dışarı
import User from "../../../../models/User"; // 5 basamak dışarı

export async function POST(request: Request) {
    try {
        await dbConnect();
        const { email, password } = await request.json();

        // Veritabanında kullanıcıyı bul
        let user = await User.findOne({ email });

        // Eğer kullanıcı yoksa (Test kolaylığı için ilk girişte oluşturuyoruz)
        if (!user) {
            const role = email === "admin@test.com" ? "admin" : "user";
            user = await User.create({ email, password, name: "Test Kullanıcı", role });
        }

        // Şifre kontrolü (Gerçek projede şifreler şifrelenmeli ama şimdilik düz bakıyoruz)
        if (user.password !== password) {
            return NextResponse.json({ error: "Hatalı şifre" }, { status: 401 });
        }

        return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json({ error: "Giriş başarısız" }, { status: 500 });
    }
}