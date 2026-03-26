"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function CheckoutPage() {
    const { id } = useParams();
    const router = useRouter();
    const [car, setCar] = useState<any>(null);
    const [days, setDays] = useState(1); // Kaç gün kiralanacak? (Varsayılan 1)
    const [cardData, setCardData] = useState({ number: "", name: "", expiry: "", cvv: "" });
    const [loading, setLoading] = useState(false);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

  

    useEffect(() => {
        fetch(`/api/cars`).then(res => res.json()).then(data => {
            const found = data.find((c: any) => c._id === id);
            setCar(found);
        });
    }, [id]);

      useEffect(() => {
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const diffTime = Math.abs(end.getTime() - start.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            setDays(diffDays > 0 ? diffDays : 1);
        }
    }, [startDate, endDate]);

    // Toplam Tutar Hesaplama
    const totalPrice = car ? car.pricePerDay * days : 0;

    const handlePayment = async (e: any) => {
        e.preventDefault();
        if (cardData.number.length !== 16) return alert("Kart numarası 16 hane olmalıdır!");
        if (days < 1) return alert("En az 1 gün kiralamalısınız!");

        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        // Simülasyon: Ödeme işleniyor
        setTimeout(async () => {
            await fetch(`/api/cars/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    isAvailable: false,
                    rentedBy: user.email,
                    // İleride kiralama geçmişi için bu bilgileri de tutabiliriz:
                    totalPaid: totalPrice,
                    rentalDays: days
                }),
            });
            alert(`Ödeme Başarılı! ${days} günlük kiralama işleminiz tamamlandı.`);
            router.push("/rentals");
        }, 2000);
    };

    if (!car) return <div className="text-center py-20">Yükleniyor...</div>;

    return (
        <main className="min-h-screen bg-gray-100 py-10 px-4 text-black font-sans">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* SOL TARAF: Kart ve Gün Seçimi */}
                <div className="space-y-6">
                    <h2 className="text-3xl font-black uppercase tracking-tighter italic">Güvenli Ödeme</h2>

                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-blue-50 space-y-6">
                        <h4 className="text-sm font-black uppercase text-gray-400 tracking-widest">Kiralama Tarihleri</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Alış Tarihi</label>
                                <input
                                    type="date"
                                    className="w-full mt-1 p-3 bg-gray-50 border-none rounded-xl font-bold outline-none text-black"
                                    onChange={(e) => setStartDate(e.target.value)}
                                    min={new Date().toISOString().split("T")[0]} // Geçmiş tarih seçilemesin
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-gray-400 ml-2 uppercase">Teslim Tarihi</label>
                                <input
                                    type="date"
                                    className="w-full mt-1 p-3 bg-gray-50 border-none rounded-xl font-bold outline-none text-black"
                                    onChange={(e) => setEndDate(e.target.value)}
                                    min={startDate || new Date().toISOString().split("T")[0]}
                                />
                            </div>
                        </div>
                        {days > 0 && <p className="text-center font-black text-blue-600 text-xs italic">{days} Günlük Kiralama Planlanıyor</p>}
                    </div>

                    {/* Görsel Kart */}
                    <div className="w-full h-56 bg-gradient-to-br from-blue-900 to-black rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-20 text-6xl font-black">VISA</div>
                        <div className="mt-12 text-2xl tracking-[0.25em] font-mono">
                            {cardData.number ? cardData.number.match(/.{1,4}/g)?.join(' ') : "**** **** **** ****"}
                        </div>
                        <div className="mt-8 flex justify-between uppercase text-xs tracking-widest">
                            <div>
                                <p className="opacity-50 mb-1">Kart Sahibi</p>
                                <p className="font-bold text-sm">{cardData.name || "AD SOYAD"}</p>
                            </div>
                            <div>
                                <p className="opacity-50 mb-1">Son Kullanma</p>
                                <p className="font-bold text-sm">{cardData.expiry || "MM/YY"}</p>
                            </div>
                        </div>
                    </div>

                    {/* Kart Formu */}
                    <form onSubmit={handlePayment} className="bg-white p-8 rounded-[2.5rem] shadow-sm space-y-4">
                        <input type="text" placeholder="Ad Soyad" required className="w-full p-4 border rounded-2xl outline-none focus:ring-2 ring-blue-500"
                            onChange={(e) => setCardData({ ...cardData, name: e.target.value })} />
                        <input type="text" placeholder="Kart Numarası" maxLength={16} required className="w-full p-4 border rounded-2xl outline-none focus:ring-2 ring-blue-500"
                            onChange={(e) => setCardData({ ...cardData, number: e.target.value })} />
                        <div className="flex gap-4">
                            <input type="text" placeholder="MM/YY" maxLength={5} required className="w-1/2 p-4 border rounded-2xl outline-none focus:ring-2 ring-blue-500"
                                onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })} />
                            <input type="text" placeholder="CVV" maxLength={3} required className="w-1/2 p-4 border rounded-2xl outline-none focus:ring-2 ring-blue-500"
                                onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })} />
                        </div>
                        <button disabled={loading} className="w-full bg-blue-600 text-white p-5 rounded-3xl font-black text-xl hover:bg-blue-700 transition active:scale-95 disabled:bg-gray-300">
                            {loading ? "İŞLEM YAPILIYOR..." : `${totalPrice.toLocaleString()} TL ÖDE`}
                        </button>
                    </form>
                </div>

                {/* SAĞ TARAF: Detaylı Sipariş Özeti */}
                <div className="bg-white p-8 rounded-[3rem] shadow-xl h-fit sticky top-24 border border-gray-100">
                    <h3 className="text-2xl font-black mb-6 uppercase italic text-gray-800">Sipariş Özeti</h3>

                    <div className="flex gap-4 mb-8">
                        <img src={car.imageUrl} className="w-32 h-20 object-cover rounded-2xl shadow-md" />
                        <div>
                            <h4 className="font-black text-lg">{car.brand} {car.model}</h4>
                            <p className="text-gray-400 text-sm">{car.year} • {car.transmission}</p>
                        </div>
                    </div>

                    <div className="space-y-4 border-t pt-6">
                        <div className="flex justify-between text-gray-600">
                            <span>Günlük Birim Fiyat</span>
                            <span className="font-bold">{car.pricePerDay} TL</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Kiralama Süresi</span>
                            <span className="font-bold text-blue-600">{days} Gün</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Sigorta & Kasko</span>
                            <span className="text-green-500 font-bold uppercase text-xs italic">Ücretsiz</span>
                        </div>
                        <div className="flex justify-between text-3xl font-black text-gray-900 border-t pt-6">
                            <span>TOPLAM</span>
                            <span className="text-blue-600">{totalPrice.toLocaleString()} TL</span>
                        </div>
                    </div>

                    <div className="mt-8 bg-blue-50 p-4 rounded-2xl">
                        <p className="text-[10px] text-blue-400 font-bold uppercase leading-tight">
                            * Ödeme yapıldığında kiralama sözleşmesini ve iptal koşullarını kabul etmiş sayılırsınız.
                        </p>
                    </div>
                </div>

            </div>
        </main>
    );
}