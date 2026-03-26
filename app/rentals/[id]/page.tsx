"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function CarDetailsPage() {
    const { id } = useParams();
    const router = useRouter();

    // Araç ve Yorum State'leri
    const [car, setCar] = useState<any>(null);
    const [comments, setComments] = useState<any[]>([]);
    const [commentText, setCommentText] = useState("");
    const [rating, setRating] = useState(5);
    const [loading, setLoading] = useState(true);

    // Verileri Çekme Fonksiyonları
    const fetchCarData = async () => {
        try {
            // Araç detayını getir
            const carRes = await fetch("/api/cars");
            const cars = await carRes.json();
            const foundCar = cars.find((c: any) => c._id === id);
            setCar(foundCar);

            // Bu araca ait yorumları getir
            const commentRes = await fetch(`/api/comments?carId=${id}`);
            const commentData = await commentRes.json();
            setComments(Array.isArray(commentData) ? commentData : []);

            setLoading(false);
        } catch (error) {
            console.error("Veri çekme hatası:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCarData();
    }, [id]);

    // Yorum Gönderme Fonksiyonu
    const handleCommentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const loggedUser = localStorage.getItem("user");

        if (!loggedUser) {
            alert("Yorum yazabilmek için giriş yapmalısın kral!");
            router.push("/login");
            return;
        }

        const user = JSON.parse(loggedUser);
        const res = await fetch("/api/comments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                carId: id,
                userName: user.name,
                userEmail: user.email,
                text: commentText,
                rating: rating,
            }),
        });

        if (res.ok) {
            setCommentText(""); // Kutuyu temizle
            setRating(5); // Yıldızı sıfırla
            fetchCarData(); // Listeyi güncelle
        }
    };

    if (loading) return <div className="p-20 text-center font-black italic uppercase text-black">Veriler Yükleniyor...</div>;
    if (!car) return <div className="p-20 text-center text-red-500 font-bold">Araç bulunamadı!</div>;

    return (
        <main className="min-h-screen bg-white text-black p-6 md:p-12 font-sans">
            <div className="max-w-6xl mx-auto">

                {/* ÜST BÖLÜM: ARAÇ DETAYLARI */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Sol: Resim */}
                    <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[450px] border border-gray-100">
                        <img src={car.imageUrl} className="w-full h-full object-cover shadow-inner" alt={car.brand} />
                    </div>

                    {/* Sağ: Bilgi Paneli */}
                    <div className="flex flex-col justify-between py-4">
                        <div>
                            <div className="flex justify-between items-start">
                                <h1 className="text-5xl font-black uppercase italic tracking-tighter">{car.brand} {car.model}</h1>
                                <span className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full font-black text-xs">{car.year}</span>
                            </div>
                            <p className="text-gray-400 mt-4 text-lg leading-relaxed">{car.description || "Premium sınıfın en konforlu ve güçlü temsilcisi ile yola çıkmaya hazır mısın?"}</p>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                    <p className="text-[10px] font-black text-gray-400 uppercase">Vites</p>
                                    <p className="text-lg font-bold">{car.transmission}</p>
                                </div>
                                <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                                    <p className="text-[10px] font-black text-gray-400 uppercase">Yakıt</p>
                                    <p className="text-lg font-bold">{car.fuelType || 'Dizel'}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 pt-6 border-t flex items-center justify-between">
                            <div>
                                <p className="text-3xl font-black text-blue-600">{car.pricePerDay} TL</p>
                                <p className="text-xs font-bold text-gray-400 uppercase">Günlük Kiralama Bedeli</p>
                            </div>
                            <button
                                onClick={() => router.push(`/checkout/${car._id}`)}
                                disabled={!car.isAvailable}
                                className={`px-10 py-5 rounded-3xl font-black text-lg transition shadow-xl active:scale-95 ${car.isAvailable ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                            >
                                {car.isAvailable ? "HEMEN KİRALA" : "BU ARAÇ DOLU"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ALT BÖLÜM: YORUMLAR */}
                <div className="mt-10 border-t pt-16">
                    <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-12">Müşteri Yorumları & Puanlar</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

                        {/* Yorum Yazma Formu */}
                        <div className="lg:col-span-1">
                            <form onSubmit={handleCommentSubmit} className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 sticky top-24">
                                <h4 className="text-xl font-black mb-6 uppercase tracking-tight">Senin Deneyimin</h4>

                                <div className="mb-4">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Puan Ver</label>
                                    <select
                                        value={rating}
                                        onChange={(e) => setRating(Number(e.target.value))}
                                        className="w-full mt-1 p-4 bg-white border-none rounded-2xl font-bold outline-none focus:ring-2 ring-blue-500"
                                    >
                                        <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                                        <option value="4">⭐⭐⭐⭐ (4/5)</option>
                                        <option value="3">⭐⭐⭐ (3/5)</option>
                                        <option value="2">⭐⭐ (2/5)</option>
                                        <option value="1">⭐ (1/5)</option>
                                    </select>
                                </div>

                                <div className="mb-6">
                                    <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Yorumun</label>
                                    <textarea
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        required
                                        placeholder="Aracı nasıl buldun?"
                                        className="w-full mt-1 p-4 bg-white border-none rounded-2xl font-medium outline-none focus:ring-2 ring-blue-500"
                                        rows={4}
                                    />
                                </div>

                                <button className="w-full bg-blue-600 text-white p-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                                    Gönder
                                </button>
                            </form>
                        </div>

                        {/* Yorum Listesi */}
                        <div className="lg:col-span-2 space-y-8">
                            {comments.length === 0 ? (
                                <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                                    <p className="text-gray-400 font-bold italic text-lg">Henüz yorum yapılmamış. <br />İlk yorumu sen yaparak diğerlerine rehber ol!</p>
                                </div>
                            ) : (
                                comments.map((c: any) => (
                                    <div key={c._id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm transition hover:shadow-md">
                                        <div className="flex justify-between items-center mb-4">
                                            <div>
                                                <span className="font-black text-blue-600 uppercase tracking-tighter">{c.userName}</span>
                                                <p className="text-[10px] text-gray-300 font-bold uppercase mt-0.5">{new Date(c.date).toLocaleDateString()}</p>
                                            </div>
                                            <div className="text-yellow-400 text-sm">
                                                {"★".repeat(c.rating)}{"☆".repeat(5 - c.rating)}
                                            </div>
                                        </div>
                                        <p className="text-gray-600 font-medium leading-relaxed italic">"{c.text}"</p>
                                    </div>
                                ))
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </main>
    );
}