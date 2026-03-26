"use client";
import { useState, Suspense } from "react"; // Suspense ekledik (URL'den email okumak için)
import { useRouter, useSearchParams } from "next/navigation";

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const email = searchParams.get("email") || "";
    const [code, setCode] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const router = useRouter();

    const handleReset = async (e: any) => {
        e.preventDefault();
        const res = await fetch("/api/auth/reset-password", {
            method: "POST",
            body: JSON.stringify({ email, code, newPassword }),
        });

        if (res.ok) {
            alert("Şifren başarıyla güncellendi! Yeni şifrenle giriş yapabilirsin.");
            router.push("/login");
        } else {
            const data = await res.json();
            alert("Hata: " + data.error);
        }
    };

    return (
        <form onSubmit={handleReset} className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-96">
            <h2 className="text-2xl font-black mb-2 uppercase italic text-blue-600">Şifre Sıfırla</h2>
            <p className="text-gray-400 text-sm mb-6">{email} adresine gelen kodu girin.</p>

            <input type="text" placeholder="6 Haneli Kod" required maxLength={6}
                className="w-full p-4 border rounded-2xl mb-4 text-center text-2xl font-black tracking-[0.5em]"
                onChange={(e) => setCode(e.target.value)} />

            <input type="password" placeholder="Yeni Şifre" required
                className="w-full p-4 border rounded-2xl mb-8"
                onChange={(e) => setNewPassword(e.target.value)} />

            <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-bold uppercase tracking-widest">
                Şifreyi Güncelle
            </button>
        </form>
    );
}

export default function ResetPassword() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 text-black">
            <Suspense fallback={<div>Yükleniyor...</div>}>
                <ResetPasswordForm />
            </Suspense>
        </main>
    );
}