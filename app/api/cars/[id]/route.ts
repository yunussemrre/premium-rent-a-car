import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import Car from "../../../../models/Car";
import { sendRentalEmail } from "@/lib/mail";

// 1. GÜNCELLEME VE MAİL (PATCH)
export async function PATCH(request: Request, { params }: any) {
    try {
        await dbConnect();
        // Next.js 15 için params'ı bekletiyoruz
        const { id } = await params;
        const body = await request.json();

        console.log("İşlem yapılan ID:", id);

        const updatedCar = await Car.findByIdAndUpdate(id, body, { new: true });

        if (!updatedCar) {
            return NextResponse.json({ error: "Araç bulunamadı" }, { status: 404 });
        }

        // Mail gönderimi
        if (body.isAvailable === false && body.rentedBy) {
            try {
                await sendRentalEmail(body.rentedBy, {
                    brand: updatedCar.brand,
                    model: updatedCar.model,
                    days: body.rentalDays || 1,
                    totalPrice: body.totalPaid || updatedCar.pricePerDay
                });
            } catch (mErr) {
                console.log("Mail hatası ama kiralama tamam.", mErr);
            }
        }

        return NextResponse.json(updatedCar);
    } catch (error: any) {
        console.error("HATA:", error.message);
        return NextResponse.json({ error: "İşlem başarısız" }, { status: 400 });
    }
}

// 2. SİLME (DELETE)
export async function DELETE(request: Request, { params }: any) {
    try {
        await dbConnect();
        const { id } = await params; // Next.js 15 düzeltmesi

        const deletedCar = await Car.findByIdAndDelete(id);

        if (!deletedCar) {
            return NextResponse.json({ error: "Silinecek araç bulunamadı" }, { status: 404 });
        }

        return NextResponse.json({ message: "Araç başarıyla silindi" });
    } catch (error: any) {
        return NextResponse.json({ error: "Silme hatası" }, { status: 400 });
    }
}