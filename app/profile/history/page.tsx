"use client";
import { useEffect, useState } from "react";

export default function HistoryPage() {
    const [rentals, setRentals] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loggedUser = localStorage.getItem("user");
        if (loggedUser) {
            const userData = JSON.parse(loggedUser);
            fetch("/api/cars")
                .then((res) => res.json())
                .then((data) => {
                    const myRentals = data.filter((car: any) => car.rentedBy === userData.email);
                    setRentals(myRentals);
                    setLoading(false);
                });
        }
    }, []);

    if (loading) return <div className="text-black font-bold italic">Yükleniyor...</div>;

    return (
        <div className="space-y-8 text-black">
            <h1 className="text-3xl font-black uppercase italic tracking-tighter">Kiralama Geçmişim</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {rentals.length === 0 ? (
                    <p className="text-gray-400 font-bold italic">Henüz bir kiralama yapmadınız.</p>
                ) : (
                    rentals.map((car) => (
                        <div key={car._id} className="bg-white p-6 rounded-[2rem] shadow-sm flex gap-6 items-center border border-gray-100">
                            <img src={car.imageUrl} className="w-32 h-20 object-cover rounded-2xl shadow-md" />
                            <div>
                                <h3 className="text-lg font-black uppercase">{car.brand} {car.model}</h3>
                                <p className="text-gray-400 text-xs font-bold mb-2">{car.year} • {car.transmission}</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-black text-blue-600">{car.pricePerDay} TL</span>
                                    <span className="text-[8px] bg-green-100 text-green-600 px-2 py-0.5 rounded font-black uppercase">Ödendi</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}