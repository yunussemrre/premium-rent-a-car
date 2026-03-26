"use client";
import { useEffect, useState } from "react";

export default function SettingsPage() {
    const [user, setUser] = useState<any>(null);
    const [formData, setFormData] = useState({ name: "", phone: "", password: "" });

    useEffect(() => {
        const loggedUser = localStorage.getItem("user");
        if (loggedUser) {
            const userData = JSON.parse(loggedUser);
            setUser(userData);
            setFormData({ name: userData.name, phone: userData.phone || "", password: "" });
        }
    }, []);

    const handleUpdate = async () => {
        const res = await fetch("/api/auth/update-profile", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: user.email, ...formData }),
        });

        if (res.ok) {
            const updated = await res.json();
            localStorage.setItem("user", JSON.stringify(updated));
            alert("Bilgileriniz başarıyla güncellendi!");
        } else {
            alert("Güncelleme başarısız.");
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-2xl space-y-8 text-black">
            <h1 className="text-3xl font-black uppercase italic tracking-tighter">Hesap Ayarları</h1>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">E-posta (Değiştirilemez)</label>
                    <input value={user.email} disabled className="w-full p-4 bg-gray-50 border-none rounded-2xl mt-1 font-bold text-gray-400 cursor-not-allowed" />
                </div>

                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Tam Adınız</label>
                    <input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-4 bg-gray-50 border-none rounded-2xl mt-1 font-bold outline-none focus:ring-2 ring-blue-500"
                    />
                </div>

                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Telefon Numarası</label>
                    <input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-4 bg-gray-50 border-none rounded-2xl mt-1 font-bold outline-none focus:ring-2 ring-blue-500"
                    />
                </div>

                <div>
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Yeni Şifre</label>
                    <input
                        type="password"
                        placeholder="Değiştirmek istemiyorsanız boş bırakın"
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full p-4 bg-gray-50 border-none rounded-2xl mt-1 font-bold outline-none focus:ring-2 ring-blue-500"
                    />
                </div>

                <button
                    onClick={handleUpdate}
                    className="w-full bg-blue-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition shadow-lg shadow-blue-100"
                >
                    Değişiklikleri Kaydet
                </button>
            </div>
        </div>
    );
}