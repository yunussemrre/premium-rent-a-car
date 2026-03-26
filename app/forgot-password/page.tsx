"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const res = await fetch("/api/auth/forgot-password", {
            method: "POST",
            body: JSON.stringify({ email }),
        });
        if (res.ok) {
            alert("Sıfırlama kodu mailinize gönderildi!");
            router.push(`/reset-password?email=${email}`);
        } else {
            alert("Hata oluştu.");
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 text-black">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-xl w-96">
                <h2 className="text-2xl font-black mb-6 uppercase italic">Şifremi Unuttum</h2>
                <input type="email" placeholder="E-posta Adresiniz" required className="w-full p-4 border rounded-2xl mb-4"
                    onChange={(e) => setEmail(e.target.value)} />
                <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-bold">KOD GÖNDER</button>
            </form>
        </main>
    );
}