import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";

export async function PATCH(request: Request) {
    try {
        await dbConnect();
        const { email, name, phone, password } = await request.json();

        const updateData: any = { name, phone };
        if (password) updateData.password = password; // Eğer şifre doluysa güncelle

        const updatedUser = await User.findOneAndUpdate(
            { email },
            updateData,
            { new: true }
        );

        return NextResponse.json(updatedUser);
    } catch (error) {
        return NextResponse.json({ error: "Güncelleme başarısız" }, { status: 400 });
    }
}