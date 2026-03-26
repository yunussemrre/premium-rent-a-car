"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
    const [formData, setFormData] = useState({ name: "", email: "", password: "", phone: "" });
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (res.ok) {
            alert("Üyeliğin başarıyla oluşturuldu! Şimdi giriş yapabilirsin.");
            router.push("/login");
        } else {
            alert("Hata: " + data.error);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 text-black p-4">
            <form onSubmit={handleRegister} className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-[400px]">
                <h1 className="text-3xl font-black mb-2 text-center text-blue-600 tracking-tighter uppercase">Bize Katıl</h1>
                <p className="text-gray-400 text-center mb-8 text-sm font-medium">Hayalindeki sürüş için hemen üye ol.</p>

                <input type="text" placeholder="Ad Soyad" required className="w-full p-4 border-2 border-gray-50 rounded-2xl mb-4 outline-none focus:border-blue-500"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} />

                <input type="email" placeholder="E-posta" required className="w-full p-4 border-2 border-gray-50 rounded-2xl mb-4 outline-none focus:border-blue-500"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} />

                <input type="tel" placeholder="Telefon (05xx...)" required className="w-full p-4 border-2 border-gray-50 rounded-2xl mb-4 outline-none focus:border-blue-500"
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />

                <input type="password" placeholder="Şifre" required className="w-full p-4 border-2 border-gray-50 rounded-2xl mb-8 outline-none focus:border-blue-500"
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })} />

                <button className="w-full bg-blue-600 text-white p-4 rounded-2xl font-black hover:bg-blue-700 transition shadow-lg shadow-blue-100 uppercase">Kayıt Ol</button>
            </form>
        </main>
    );
}