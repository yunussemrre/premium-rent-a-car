"use client";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        const res = await fetch("/api/contact", {
            method: "POST",
            body: JSON.stringify(formData),
        });
        if (res.ok) {
            alert("Mesajınız başarıyla iletildi! En kısa sürede döneceğiz.");
            setFormData({ name: "", email: "", subject: "", message: "" });
        }
        setLoading(false);
    };

    return (
        <main className="min-h-screen bg-white text-black py-20 px-6">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-6 text-blue-600">Bize Ulaşın</h1>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Kiralama süreçleri, şikayetleriniz veya iş birliği talepleriniz için form üzerinden bize ulaşabilirsiniz.
                        Müşteri destek ekibimiz 7/24 yanınızda.
                    </p>
                    <div className="space-y-4 font-bold">
                        <p>📍 İstanbul, Premium Plaza No:12</p>
                        <p>📞 0212 555 00 00</p>
                        <p>✉️ destek@premiumrent.com</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 p-8 rounded-[3rem]">
                    <input type="text" placeholder="Adınız" required className="w-full p-4 rounded-2xl border-none outline-none focus:ring-2 ring-blue-500"
                        value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    <input type="email" placeholder="E-posta" required className="w-full p-4 rounded-2xl border-none outline-none focus:ring-2 ring-blue-500"
                        value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    <input type="text" placeholder="Konu" required className="w-full p-4 rounded-2xl border-none outline-none focus:ring-2 ring-blue-500"
                        value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
                    <textarea placeholder="Mesajınız..." rows={4} required className="w-full p-4 rounded-2xl border-none outline-none focus:ring-2 ring-blue-500"
                        value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                    <button disabled={loading} className="w-full bg-blue-600 text-white p-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition">
                        {loading ? "GÖNDERİLİYOR..." : "MESAJI GÖNDER"}
                    </button>
                </form>
            </div>
        </main>
    );
}